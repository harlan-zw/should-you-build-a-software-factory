<script setup lang="ts">
import { defineSlide } from '#imports'
import { useDeckClickCount } from '~/composables/useDeckClicks'

const click = useDeckClickCount()

defineSlide({
  title: 'So I went multi-threaded.',
  layout: 'hero',
  chapter: 'Why',
  clicks: 1,
})
</script>

<template>
  <div class="intro">
    <p class="line deck-rise">
      So I went <em data-owner="human">multi-threaded</em>.
    </p>
    <div class="faces">
      <figure class="face deck-rise" data-owner="human" :style="{ '--i': 1 }">
        <img src="/harlan.png" alt="" width="240" height="240">
        <figcaption class="caption">
          <span>Harlan Wilton</span>
          <span class="sub">
            <span class="sub-emoji" aria-hidden="true">🧑</span>
            Main thread · Building
          </span>
        </figcaption>
      </figure>
      <div class="become" :data-on="click >= 1 || undefined" :aria-hidden="click < 1">
        <span class="parallel" aria-label="running in parallel with">
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </span>
        <figure class="face" data-owner="factory">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="240" height="240">
          <figcaption class="caption">
            <span>Harlan Agent</span>
            <span class="sub">
              <UIcon name="i-simple-icons-github" class="sub-icon" aria-hidden="true" />
              Background · Triage, review &amp; automations
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-8);
  text-align: center;
}

.line {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-stat-lg);
  font-stretch: var(--wdth-heading);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
}

.line em {
  color: var(--tone);
  font-style: normal;
}

.faces {
  display: flex;
  align-items: flex-start;
  gap: var(--deck-s-7);
}

.become {
  display: flex;
  align-items: flex-start;
  gap: var(--deck-s-7);
}

.face {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-5);
  margin: 0;
}

.face img {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 6px var(--tone);
}

.face figcaption {
  color: var(--ui-text-highlighted);
  font-family: var(--font-display);
  font-size: var(--deck-fs-card);
  font-weight: var(--wght-title);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
  white-space: nowrap;
}

.caption {
  display: grid;
  justify-items: center;
  gap: var(--deck-s-2);
}

.sub {
  display: inline-flex;
  align-items: center;
  gap: var(--deck-s-2);
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: var(--deck-fs-meta);
  font-weight: 500;
  letter-spacing: 0;
}

.sub-emoji {
  font-size: 24px;
  line-height: 1;
}

.sub-icon {
  width: 24px;
  height: 24px;
  color: var(--ui-text-highlighted);
}

/* Parallel bars (||) sitting level with the faces: running alongside, not replacing. */
.parallel {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  height: 220px;
  padding-inline: var(--deck-s-2);
}

.parallel i {
  display: block;
  width: 10px;
  height: 92px;
  background: var(--ui-border-accented);
}

.parallel i:first-child {
  background: var(--deck-human);
}

.parallel i:last-child {
  background: var(--deck-factory);
}

/* Space is held before the click, so my face does not jump when the agent arrives. */
.become {
  opacity: 0;
  translate: calc(var(--deck-s-5) * -1) 0;
  transition: opacity 0.4s ease, translate 0.4s ease;
}

.become[data-on] {
  opacity: 1;
  translate: 0 0;
}

@media (prefers-reduced-motion: reduce) {
  .become {
    transition: none;
  }
}
</style>
