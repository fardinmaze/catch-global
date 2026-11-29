<script setup>
// Two-row logo marquee: clients scroll left, our products scroll right.
// Logos sit on white chips so every mark keeps its own colours on the dark
// page. Each row's list is repeated so one copy is always wider than the
// screen; the row slides by exactly half (two identical halves) and loops.
import { logoTicker } from '../data/site'

const rows = [
  { id: 'clients', label: 'Clients', items: logoTicker.clients, reps: 2, dur: 50 },
  { id: 'products', label: 'Our products', items: logoTicker.products, reps: 4, dur: 40, reverse: true },
]
const loop = (r) => Array.from({ length: r.reps * 2 }, () => r.items).flat()
</script>

<template>
  <section class="logo-ticker" aria-labelledby="logo-ticker-title">
    <div class="container logo-ticker__head">
      <p id="logo-ticker-title" class="eyebrow">Clients &amp; projects</p>
    </div>
    <div v-for="r in rows" :key="r.id" class="logo-ticker__row">
      <p class="sr-only">{{ r.label }}: {{ r.items.map((i) => i.name).join(', ') }}</p>
      <div class="logo-ticker__track" aria-hidden="true">
        <div
          class="logo-ticker__list"
          :class="{ 'logo-ticker__list--reverse': r.reverse }"
          :style="{ '--dur': `${r.dur}s` }"
        >
          <span v-for="(item, i) in loop(r)" :key="i" class="logo-ticker__chip" :title="item.name">
            <img
              :src="item.logo"
              :alt="item.name"
              :class="{ 'is-badge': item.badge, 'is-wide': item.wide }"
              loading="lazy"
              decoding="async"
            />
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.logo-ticker {
  border-block: 1px solid var(--line);
  padding-block: 36px 40px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}
.logo-ticker__head .eyebrow { margin-bottom: 4px; }
.logo-ticker__track {
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}
.logo-ticker__list {
  display: flex;
  width: max-content;
  animation: logo-ticker var(--dur) linear infinite;
}
.logo-ticker__list--reverse { animation-direction: reverse; }
.logo-ticker__track:hover .logo-ticker__list { animation-play-state: paused; }
.logo-ticker__chip {
  flex: none;
  display: grid;
  place-items: center;
  height: 88px;
  min-width: 180px;
  margin-right: 16px;
  padding: 0 32px;
  border-radius: var(--radius-sm);
  background: #fff;
  transition: transform 0.3s;
}
.logo-ticker__chip:hover { transform: translateY(-2px); }
.logo-ticker__chip img {
  display: block;
  width: auto;
  height: auto;
  max-height: 40px;
  max-width: 200px;
}
.logo-ticker__chip img.is-badge { max-height: 64px; }
.logo-ticker__chip img.is-wide { max-width: 220px; }
@keyframes logo-ticker { to { transform: translateX(-50%); } }

@media (max-width: 560px) {
  .logo-ticker__chip { height: 68px; min-width: 132px; padding: 0 20px; margin-right: 12px; }
  .logo-ticker__chip img { max-height: 30px; max-width: 150px; }
  .logo-ticker__chip img.is-badge { max-height: 50px; }
  .logo-ticker__chip img.is-wide { max-width: 190px; }
}

/* Reduced motion: no marquee; the first copy becomes a swipeable row. */
@media (prefers-reduced-motion: reduce) {
  .logo-ticker__track { overflow-x: auto; mask-image: none; padding-inline: var(--gutter); }
}
</style>
