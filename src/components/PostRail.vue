<script setup>
// One titled row of social posts that scrolls sideways, with chevron buttons
// to page left/right. The buttons disable at either end and hide when every
// post already fits. Swipe, trackpad and keyboard scrolling still work.
import { ref, onMounted, onUnmounted } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  title: { type: String, required: true },
  note: String,
  unit: { type: String, default: 'slides' },
  ratio: { type: String, default: '1 / 1' },
  slides: { type: Array, required: true }, // [{ src (base, -640/-1080.webp), alt }]
})

const track = ref(null)
const atStart = ref(true)
const atEnd = ref(false)
const scrollable = ref(false)

function update() {
  const el = track.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  scrollable.value = max > 4
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft >= max - 4
}

function page(dir) {
  const el = track.value
  if (!el) return
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
}

let ro
onMounted(() => {
  update()
  ro = new ResizeObserver(update)
  ro.observe(track.value)
})
onUnmounted(() => ro?.disconnect())

const tall = props.ratio === '4 / 5'
</script>

<template>
  <section class="rail" :class="{ 'rail--tall': tall }" :style="{ '--post-ratio': ratio }" :aria-label="title">
    <div class="rail__head">
      <div class="rail__title">
        <h3>{{ title }}</h3>
        <span>{{ note }} · {{ slides.length }} {{ unit }}</span>
      </div>
      <div v-show="scrollable" class="rail__nav">
        <button type="button" class="rail__btn" :disabled="atStart" :aria-label="`Previous posts: ${title}`" @click="page(-1)">
          <AppIcon name="chevron" :size="20" />
        </button>
        <button type="button" class="rail__btn rail__btn--next" :disabled="atEnd" :aria-label="`Next posts: ${title}`" @click="page(1)">
          <AppIcon name="chevron" :size="20" />
        </button>
      </div>
    </div>
    <ol ref="track" class="rail__track" @scroll.passive="update">
      <li v-for="(sl, k) in slides" :key="sl.src">
        <img
          :src="`${sl.src}-640.webp`"
          :srcset="`${sl.src}-640.webp 640w, ${sl.src}-1080.webp 1080w`"
          :sizes="tall ? '(max-width: 640px) 46vw, 200px' : '(max-width: 640px) 46vw, 220px'"
          :alt="sl.alt"
          width="640" :height="tall ? 800 : 640"
          loading="lazy" decoding="async"
          @load="update"
        />
        <span class="rail__n" aria-hidden="true">{{ k + 1 }}</span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.rail { display: grid; gap: 16px; }
.rail__head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; }
.rail__title { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 16px; min-width: 0; }
.rail__title h3 { font-size: clamp(20px, 1.8vw, 24px); }
.rail__title span { font-size: 14px; color: var(--muted); }

.rail__nav { display: flex; gap: 8px; flex: none; }
.rail__btn {
  width: 42px; height: 42px;
  display: grid; place-items: center;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: none;
  color: var(--text);
  transition: background 0.25s, border-color 0.25s, color 0.25s, transform 0.2s var(--ease), opacity 0.25s;
}
.rail__btn:hover:not(:disabled) { background: var(--gold); border-color: var(--gold); color: var(--ink); }
.rail__btn:active:not(:disabled) { transform: scale(0.94); }
.rail__btn:disabled { opacity: 0.3; cursor: default; }
.rail__btn--next :deep(svg) { transform: rotate(180deg); }

.rail__track {
  list-style: none;
  margin: 0 calc(-1 * var(--gutter));
  padding: 0 var(--gutter) 10px;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 220px;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--gutter);
  scrollbar-width: none;
}
.rail__track::-webkit-scrollbar { display: none; }
.rail--tall .rail__track { grid-auto-columns: 200px; }
.rail__track li { position: relative; scroll-snap-align: start; }
.rail__track img { width: 100%; height: auto; aspect-ratio: var(--post-ratio, 1 / 1); object-fit: cover; border-radius: 14px; border: 1px solid var(--line); }
.rail__n {
  position: absolute; left: 8px; bottom: 8px;
  min-width: 24px; height: 24px; padding: 0 7px;
  border-radius: 999px;
  display: grid; place-items: center;
  background: rgba(10, 14, 23, 0.72);
  color: #fff; font-size: 12px; font-weight: 600;
}

@media (max-width: 640px) {
  .rail__track, .rail--tall .rail__track { grid-auto-columns: 46vw; }
  .rail__btn { width: 38px; height: 38px; }
}
</style>
