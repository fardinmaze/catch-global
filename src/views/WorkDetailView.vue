<script setup>
// Project page: /our-work/:slug. Every entry in `work` renders its story and
// deliverables here; entries with a `caseStudy` also get the campaign phases,
// the carousel gallery and the reels.
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { work } from '../data/site'
import AppIcon from '../components/AppIcon.vue'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const index = computed(() => work.findIndex((w) => w.slug === route.params.slug))
const p = computed(() => work[index.value])
const cs = computed(() => p.value?.caseStudy)
const next = computed(() => work[(index.value + 1) % work.length])

const heroBlobs = [
  ['#0b2a6b', 0.25, 0.4, 0.75, 0.7],
  ['#1e5fd6', 0.6, 0.5, 0.3, 0.3],
  ['#f2b632', 0.18, 0.3, 0.85, 0.2],
]
const srcset = (base) => `${base}-640.webp 640w, ${base}-1080.webp 1080w`
</script>

<template>
  <NotFoundView v-if="!p" />
  <div v-else>
    <PageHero :eyebrow="p.eyebrow" :title="p.client + (p.title ? ' — ' + p.title : '')" :body="cs?.intro || p.card" :blobs="heroBlobs" glow="30% 60%">
      <RouterLink to="/our-work" class="back link-arrow"><AppIcon name="arrow" :size="16" class="back__icon" /> All work</RouterLink>
      <template v-if="cs?.invitation" #aside>
        <figure class="poster">
          <img
            :src="cs.invitation.src + '-1080.webp'"
            :srcset="srcset(cs.invitation.src)"
            sizes="(max-width: 960px) 80vw, 420px"
            :alt="cs.invitation.alt"
            width="1080" height="1350"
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
      <!-- 01 + 02: the pre-event carousel -->
      <section class="section section--alt">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow" v-reveal>Campaign · before the day</p>
              <h2 class="h2" v-reveal="80">{{ cs.phases[1].title }}.</h2>
            </div>
            <div class="phase-copy" v-reveal="160">
              <p class="lead">{{ cs.phases[0].text }}</p>
              <p class="lead">{{ cs.phases[1].text }}</p>
            </div>
          </div>
        </div>
        <ol class="slides" aria-label="What to expect on ANZAC Day carousel">
          <li v-for="(s, i) in cs.carousel" :key="s.src" class="slide">
            <img :src="s.src + '-1080.webp'" :srcset="srcset(s.src)" sizes="(max-width: 640px) 78vw, 380px" :alt="s.alt" width="1080" height="1080" loading="lazy" decoding="async" />
            <p class="slide__cap"><span>{{ String(i + 1).padStart(2, '0') }}</span> {{ s.title }}</p>
          </li>
        </ol>
      </section>

      <!-- 03 + 04: the reels -->
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow" v-reveal>Video · promo and event reels</p>
              <h2 class="h2" v-reveal="80">From the march promo to the final whistle.</h2>
            </div>
            <div class="phase-copy" v-reveal="160">
              <p class="lead">{{ cs.phases[2].text }}</p>
              <p class="lead">{{ cs.phases[3].text }}</p>
            </div>
          </div>
          <ul class="reels">
            <li v-for="(r, i) in cs.reels" :key="r.src" class="reel" v-reveal="i * 100">
              <video :src="r.src" :poster="r.poster" controls playsinline preload="none" width="720" height="1280">
                <a :href="r.src">Download {{ r.title }}</a>
              </video>
              <div class="reel__meta">
                <strong>{{ r.title }}</strong>
                <span>{{ r.note }}</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <!-- Process recap -->
      <section class="section section--alt">
        <div class="container">
          <p class="eyebrow" v-reveal>How it came together</p>
          <ol class="steps">
            <li v-for="(s, i) in cs.phases" :key="s.step" class="step" v-reveal="i * 80">
              <span class="step__num">{{ s.step }}</span>
              <h3>{{ s.title }}</h3>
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

.poster {
  margin: 0;
  justify-self: center;
  width: min(100%, 420px);
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.7);
  transform: rotate(2deg);
}
.poster img { width: 100%; height: auto; }

.facts-wrap { border-bottom: 1px solid var(--line); }
.facts { margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); }
.facts__item { padding: 28px 24px 28px 0; display: grid; gap: 6px; }
.facts__item + .facts__item { padding-left: 24px; border-left: 1px solid var(--line); }
.facts dt { font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); }
.facts dd { margin: 0; font-family: var(--font-display); font-size: 17px; line-height: 1.35; }

.overview { display: grid; grid-template-columns: 1.3fr 1fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
.overview__story { display: grid; gap: 20px; font-size: clamp(17px, 1.4vw, 20px); color: #c9d0dd; max-width: 62ch; }
.overview__story p:first-child { font-family: var(--font-display); font-size: clamp(21px, 2vw, 27px); line-height: 1.4; color: var(--text); }
.deliv { display: grid; gap: 20px; justify-items: start; padding: 28px; border-radius: var(--radius); border: 1px solid var(--line); background: var(--bg-2); }
.deliv h2 { font-size: 18px; }
.deliv ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; font-size: 15px; color: #c9d0dd; }
.deliv li { display: flex; gap: 10px; align-items: flex-start; }
.deliv svg { color: var(--gold); flex: none; margin-top: 4px; }

.phase-copy { display: grid; gap: 16px; }

/* Carousel: a swipeable row that bleeds past the container on both sides */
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
.slide img { width: 100%; height: auto; aspect-ratio: 1; border-radius: var(--radius); border: 1px solid var(--line); }
.slide__cap { font-family: var(--font-display); font-size: 17px; font-weight: 500; }
.slide__cap span { color: var(--gold); margin-right: 8px; font-size: 13px; letter-spacing: 0.06em; }

.reels { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.reel { display: grid; gap: 14px; }
.reel video {
  width: 100%;
  height: auto;
  aspect-ratio: 9 / 16;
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
  .poster { transform: none; width: min(100%, 360px); }
  .facts { grid-template-columns: 1fr 1fr; }
  .facts__item:nth-child(3) { padding-left: 0; border-left: 0; }
  .facts__item:nth-child(n + 3) { border-top: 1px solid var(--line); }
  .overview { grid-template-columns: 1fr; }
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
