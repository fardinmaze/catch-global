<script setup>
// Project page: /our-work/:slug. Every entry in `work` renders its story and
// deliverables here. Entries with a `caseStudy` also get a cover, key facts
// and a list of media blocks:
//   gallery — swipeable row of images (shape: 'square' | 'wide', wide keeps each image's own ratio)
//   series  — titled rows of social posts (PostRail: chevron buttons page left/right)
//   reels   — vertical videos, 9:16 unless the block sets `ratio`
//   films   — landscape 16:9 videos; an item can offer language `versions`
//             or an `embed` URL (loaded only when the visitor presses play)
import { computed, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import { work } from '../data/site'
import AppIcon from '../components/AppIcon.vue'
import PostRail from '../components/PostRail.vue'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const index = computed(() => work.findIndex((w) => w.slug === route.params.slug))
const p = computed(() => work[index.value])
const cs = computed(() => p.value?.caseStudy)
const next = computed(() => work[(index.value + 1) % work.length])
const portrait = computed(() => cs.value?.cover && cs.value.cover.h >= cs.value.cover.w) // square covers get the poster treatment too

const heroBlobs = [
  ['#0b2a6b', 0.25, 0.4, 0.75, 0.7],
  ['#1e5fd6', 0.6, 0.5, 0.3, 0.3],
  ['#f2b632', 0.18, 0.3, 0.85, 0.2],
]
const srcset = (base, w) => `${base}-640.webp 640w, ${base}-${w}.webp ${w}w`

// Per-film UI state, keyed "block-item": chosen language version, embed opened.
const lang = reactive({})
const opened = reactive({})
watch(() => route.params.slug, () => {
  Object.keys(lang).forEach((k) => delete lang[k])
  Object.keys(opened).forEach((k) => delete opened[k])
})
const filmSrc = (f, key) => (f.versions ? f.versions[lang[key] ?? 0].src : f.src)
</script>

<template>
  <NotFoundView v-if="!p" />
  <div v-else :key="p.slug">
    <PageHero :eyebrow="p.eyebrow" :title="p.client + (p.title ? ' — ' + p.title : '')" :body="cs?.intro || p.card" :blobs="heroBlobs" glow="30% 60%">
      <RouterLink to="/our-work" class="back link-arrow"><AppIcon name="arrow" :size="16" class="back__icon" /> All work</RouterLink>
      <template v-if="cs?.cover" #aside>
        <figure class="cover" :class="portrait ? 'cover--portrait' : 'cover--wide'">
          <img
            :src="`${cs.cover.src}-${cs.cover.w}.webp`"
            :srcset="srcset(cs.cover.src, cs.cover.w)"
            :sizes="portrait ? '(max-width: 960px) 80vw, 420px' : '(max-width: 960px) 92vw, 560px'"
            :alt="cs.cover.alt"
            :width="cs.cover.w" :height="cs.cover.h"
            fetchpriority="high"
          />
        </figure>
      </template>
    </PageHero>

    <section v-if="cs" class="facts-wrap">
      <div class="container">
        <dl class="facts">
          <div v-for="f in cs.facts" :key="f.label" class="facts__item">
            <dt>{{ f.label }}</dt>
            <dd>{{ f.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Overview: the approved story copy + deliverables (every project) -->
    <section class="section">
      <div class="container overview">
        <div>
          <p class="eyebrow" v-reveal>Overview</p>
          <div class="overview__story" v-reveal="80">
            <p v-for="(t, j) in p.story" :key="j">{{ t }}</p>
          </div>
        </div>
        <aside class="deliv" v-reveal="160">
          <h2>Services / deliverables</h2>
          <ul>
            <li v-for="d in p.deliverables" :key="d"><AppIcon name="check" :size="16" /> {{ d }}</li>
          </ul>
          <a v-for="l in p.links" :key="l.href" :href="l.href" target="_blank" rel="noopener" class="link-arrow">
            {{ l.label }} <AppIcon name="external" :size="15" /><span class="sr-only">(opens in a new tab)</span>
          </a>
        </aside>
      </div>
    </section>

    <template v-if="cs">
      <section v-for="(b, bi) in cs.blocks" :key="bi" class="section" :class="{ 'section--alt': bi % 2 === 0 }">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow" v-reveal>{{ b.eyebrow }}</p>
              <h2 class="h2" v-reveal="80">{{ b.title }}</h2>
            </div>
            <div class="block-copy" v-reveal="160">
              <p v-for="(t, ti) in b.text" :key="ti" class="lead">{{ t }}</p>
            </div>
          </div>

          <!-- Landscape films -->
          <ul v-if="b.type === 'films'" class="films" :class="{ 'films--single': b.items.length === 1 }">
            <li v-for="(f, fi) in b.items" :key="fi" class="film" v-reveal="fi * 100">
              <div class="film__frame">
                <template v-if="f.embed">
                  <iframe
                    v-if="opened[`${bi}-${fi}`]"
                    :src="f.embed"
                    :title="f.title"
                    allow="autoplay; fullscreen"
                    allowfullscreen
                    loading="lazy"
                  ></iframe>
                  <button v-else type="button" class="film__facade" @click="opened[`${bi}-${fi}`] = true">
                    <img :src="f.poster" alt="" loading="lazy" decoding="async" />
                    <span class="film__play" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
                    </span>
                    <span class="sr-only">Play {{ f.title }}</span>
                  </button>
                </template>
                <video
                  v-else
                  :key="filmSrc(f, `${bi}-${fi}`)"
                  :src="filmSrc(f, `${bi}-${fi}`)"
                  :poster="f.poster"
                  controls playsinline preload="none"
                  width="960" height="540"
                ></video>
              </div>
              <div class="film__meta">
                <div>
                  <strong>{{ f.title }}</strong>
                  <span>{{ f.note }}</span>
                </div>
                <div v-if="f.versions" class="langs" role="group" :aria-label="`Language for ${f.title}`">
                  <button
                    v-for="(v, vi) in f.versions"
                    :key="v.label"
                    type="button"
                    class="langs__btn"
                    :class="{ 'is-active': (lang[`${bi}-${fi}`] ?? 0) === vi }"
                    :aria-pressed="(lang[`${bi}-${fi}`] ?? 0) === vi"
                    @click="lang[`${bi}-${fi}`] = vi"
                  >{{ v.label }}</button>
                </div>
              </div>
            </li>
          </ul>

          <!-- Content series: titled rows of social posts with chevron navigation -->
          <div v-else-if="b.type === 'series'" class="series">
            <PostRail v-for="sr in b.items" :key="sr.title" :title="sr.title" :note="sr.note" :unit="sr.unit || 'slides'" :ratio="sr.ratio || '1 / 1'" :slides="sr.slides" />
          </div>

          <!-- Vertical reels -->
          <ul v-else-if="b.type === 'reels'" class="reels" :style="b.ratio ? { '--reel-ratio': b.ratio } : null">
            <li v-for="(r, ri) in b.items" :key="r.src" class="reel" v-reveal="ri * 100">
              <video :src="r.src" :poster="r.poster" controls playsinline preload="none">
                <a :href="r.src">Download {{ r.title }}</a>
              </video>
              <div class="reel__meta">
                <strong>{{ r.title }}</strong>
                <span>{{ r.note }}</span>
              </div>
            </li>
          </ul>
        </div>

        <!-- Image row (bleeds past the container) -->
        <ol v-if="b.type === 'gallery'" class="slides" :class="`slides--${b.shape || 'square'}`" :aria-label="b.title">
          <li v-for="(s, si) in b.items" :key="s.src" class="slide">
            <img
              :src="`${s.src}-${s.w}.webp`"
              :srcset="srcset(s.src, s.w)"
              :sizes="b.shape === 'wide' ? '(max-width: 640px) 86vw, 560px' : '(max-width: 640px) 78vw, 380px'"
              :alt="s.alt"
              :width="s.w" :height="s.h"
              :style="b.shape === 'wide' ? { aspectRatio: `${s.w} / ${s.h}` } : null"
              loading="lazy" decoding="async"
            />
            <p class="slide__cap"><span>{{ String(si + 1).padStart(2, '0') }}</span> {{ s.title }}</p>
          </li>
        </ol>
      </section>

      <!-- Process recap -->
      <section class="section" :class="{ 'section--alt': cs.blocks.length % 2 === 0 }">
        <div class="container">
          <p class="eyebrow" v-reveal>How it came together</p>
          <ol class="steps">
            <li v-for="(s, i) in cs.steps" :key="s" class="step" v-reveal="i * 80">
              <span class="step__num">{{ String(i + 1).padStart(2, '0') }}</span>
              <h3>{{ s }}</h3>
            </li>
          </ol>
        </div>
      </section>
    </template>

    <section class="next">
      <div class="container">
        <RouterLink :to="`/our-work/${next.slug}`" class="next__link">
          <span class="next__label">Next project</span>
          <span class="next__name">{{ next.client }}<span v-if="next.title"> — {{ next.title }}</span></span>
          <AppIcon name="arrow-up-right" :size="28" class="next__icon" />
        </RouterLink>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.back { margin-top: 32px; }
.back__icon { transform: rotate(180deg); }
.link-arrow.back:hover .back__icon { transform: rotate(180deg) translateX(3px); }

.cover {
  margin: 0;
  justify-self: center;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.7);
}
.cover img { width: 100%; height: auto; }
.cover--portrait { width: min(100%, 420px); transform: rotate(2deg); }
.cover--wide { width: 100%; }

.facts-wrap { border-bottom: 1px solid var(--line); }
.facts { margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); }
.facts__item { padding: 28px 24px 28px 0; display: grid; gap: 6px; align-content: start; }
.facts__item + .facts__item { padding-left: 24px; border-left: 1px solid var(--line); }
.facts dt { font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); }
.facts dd { margin: 0; font-family: var(--font-display); font-size: 17px; line-height: 1.35; }

.overview { display: grid; grid-template-columns: 1.3fr 1fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
.overview__story { display: grid; gap: 20px; font-size: clamp(17px, 1.4vw, 20px); color: #c9d0dd; max-width: 62ch; }
.overview__story p:first-child { font-family: var(--font-display); font-size: clamp(21px, 2vw, 27px); line-height: 1.4; color: var(--text); }
.deliv { display: grid; gap: 20px; justify-items: start; padding: 28px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--bg-2); }
.deliv h2 { font-size: 18px; }
.deliv .link-arrow { max-width: 100%; overflow-wrap: anywhere; }
.overview > * { min-width: 0; }
.deliv ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; font-size: 15px; color: #c9d0dd; }
.deliv li { display: flex; gap: 10px; align-items: flex-start; }
.deliv svg { color: var(--gold); flex: none; margin-top: 4px; }

.block-copy { display: grid; gap: 16px; }

/* Image row: swipeable, bleeds past the container on both sides */
.slides {
  list-style: none;
  margin: 0;
  padding: 0 max(var(--gutter), calc((100vw - var(--container)) / 2 + var(--gutter))) 16px;
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: max(var(--gutter), calc((100vw - var(--container)) / 2 + var(--gutter)));
  scrollbar-width: thin;
}
.slide { flex: none; width: clamp(260px, 30vw, 380px); scroll-snap-align: start; display: grid; gap: 14px; }
.slides--wide .slide { width: clamp(280px, 40vw, 560px); }
.slide img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; border-radius: var(--radius); border: 1px solid var(--line); }
.slides--wide .slide img { aspect-ratio: 16 / 9; }
.slide__cap { font-family: var(--font-display); font-size: 17px; font-weight: 500; }
.slide__cap span { color: var(--gold); margin-right: 8px; font-size: 13px; letter-spacing: 0.06em; }

/* Landscape films */
.films { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
.films--single { grid-template-columns: 1fr; max-width: 1000px; }
.film { display: grid; gap: 16px; }
.film__frame { position: relative; aspect-ratio: 16 / 9; border-radius: var(--radius); overflow: hidden; border: 1px solid var(--line); background: var(--bg-3); }
.film__frame video, .film__frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; object-fit: cover; background: #000; }
.film__facade { position: absolute; inset: 0; padding: 0; border: 0; background: none; cursor: pointer; }
.film__facade img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease), filter 0.4s; filter: brightness(0.8); }
.film__facade:hover img { transform: scale(1.03); filter: brightness(0.95); }
.film__play {
  position: absolute; left: 50%; top: 50%;
  width: 76px; height: 76px; margin: -38px 0 0 -38px;
  border-radius: 50%;
  display: grid; place-items: center;
  background: var(--gold); color: var(--ink);
  box-shadow: 0 12px 40px -10px rgba(0, 0, 0, 0.6);
  transition: transform 0.35s var(--ease), background 0.25s;
}
.film__facade:hover .film__play { transform: scale(1.08); background: var(--gold-hover); }
.film__meta { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 20px; }
.film__meta > div:first-child { display: grid; gap: 2px; }
.film__meta strong { font-family: var(--font-display); font-size: 18px; font-weight: 600; }
.film__meta span { font-size: 14px; color: var(--muted); }
.langs { display: inline-flex; padding: 4px; gap: 4px; border-radius: 999px; border: 1px solid var(--line); }
.langs__btn { padding: 8px 16px; border: 0; border-radius: 999px; background: none; color: var(--muted); font-size: 14px; font-weight: 500; transition: background 0.25s, color 0.25s; }
.langs__btn:hover { color: var(--text); }
.langs__btn.is-active { background: var(--text); color: var(--ink); }

/* Content series (rows are PostRail components) */
.series { display: grid; gap: clamp(36px, 4vw, 52px); }

/* Vertical reels */
.reels { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
.reel { display: grid; gap: 14px; }
.reel video {
  width: 100%;
  height: auto;
  aspect-ratio: var(--reel-ratio, 9 / 16);
  object-fit: cover;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: var(--bg-2);
}
.reel__meta { display: grid; gap: 2px; }
.reel__meta strong { font-family: var(--font-display); font-size: 18px; font-weight: 600; }
.reel__meta span { font-size: 14px; color: var(--muted); }

.steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.step { padding: 26px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--bg); display: grid; gap: 28px; align-content: space-between; min-height: 180px; }
.section--alt .step { background: var(--bg); }
.section:not(.section--alt) .step { background: var(--bg-2); }
.step__num { font-family: var(--font-display); font-size: 15px; color: var(--gold); letter-spacing: 0.06em; }
.step h3 { font-size: clamp(20px, 1.8vw, 24px); line-height: 1.2; }

.next { border-top: 1px solid var(--line); }
.next__link { display: grid; grid-template-columns: 1fr auto; gap: 6px 24px; align-items: end; padding-block: clamp(48px, 7vw, 88px); }
.next__label { grid-column: 1 / -1; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }
.next__name { font-family: var(--font-display); font-size: clamp(30px, 4.5vw, 56px); font-weight: 600; letter-spacing: -0.03em; line-height: 1.05; transition: color 0.3s; }
.next__name span { color: var(--muted); font-weight: 500; }
.next__icon { color: var(--gold); transition: transform 0.4s var(--ease); }
.next__link:hover .next__name { color: var(--gold); }
.next__link:hover .next__icon { transform: translate(4px, -4px); }

@media (max-width: 960px) {
  .cover--portrait { transform: none; width: min(100%, 360px); }
  .facts { grid-template-columns: 1fr 1fr; }
  .facts__item:nth-child(3) { padding-left: 0; border-left: 0; }
  .facts__item:nth-child(n + 3) { border-top: 1px solid var(--line); }
  .overview { grid-template-columns: 1fr; }
  .films { grid-template-columns: 1fr; }
  .steps { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 720px) {
  .reels { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 72vw; overflow-x: auto; scroll-snap-type: x mandatory; margin-inline: calc(-1 * var(--gutter)); padding-inline: var(--gutter); scroll-padding-inline: var(--gutter); padding-bottom: 12px; }
  .reel { scroll-snap-align: start; }
}
@media (max-width: 520px) {
  .facts { grid-template-columns: 1fr; }
  .facts__item, .facts__item + .facts__item { padding: 18px 0; border-left: 0; }
  .facts__item + .facts__item { border-top: 1px solid var(--line); }
  .steps { grid-template-columns: 1fr; }
  .step { min-height: 0; }
}
</style>
