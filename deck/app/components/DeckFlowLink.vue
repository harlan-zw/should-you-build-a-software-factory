<script setup lang="ts">
/** The moving dashes between two steps: work travelling through the factory. */
const { direction = 'right' } = defineProps<{ direction?: 'right' | 'left' | 'down' }>()
</script>

<template>
  <span class="link" :data-direction="direction" aria-hidden="true">
    <span class="link-dash" />
  </span>
</template>

<style scoped>
.link {
  position: relative;
  display: block;
  flex: 0 0 72px;
  align-self: center;
  width: 72px;
  height: 4px;
}

.link[data-direction='left'] {
  transform: scaleX(-1);
}

.link[data-direction='down'] {
  width: 4px;
  height: 56px;
  flex-basis: 56px;
  justify-self: center;
}

.link-dash {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(90deg, var(--deck-factory) 0 10px, transparent 10px 22px);
  opacity: 0.75;
  mask-image: linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent);
}

.link[data-direction='down'] .link-dash {
  background: repeating-linear-gradient(180deg, var(--deck-factory) 0 10px, transparent 10px 22px);
  mask-image: linear-gradient(180deg, transparent, #000 25%, #000 75%, transparent);
}

.link::after {
  position: absolute;
  top: 50%;
  right: 4px;
  width: 16px;
  height: 16px;
  border-top: 4px solid var(--deck-factory);
  border-right: 4px solid var(--deck-factory);
  content: '';
  transform: translateY(-50%) rotate(45deg);
}

.link[data-direction='down']::after {
  top: auto;
  right: 50%;
  bottom: 4px;
  transform: translateX(50%) rotate(135deg);
}

@media (prefers-reduced-motion: no-preference) {
  .link-dash {
    animation: link-dash 1.4s linear infinite;
  }

  .link[data-direction='down'] .link-dash {
    animation-name: link-dash-down;
  }
}

@keyframes link-dash {
  to {
    background-position: 22px 0;
  }
}

@keyframes link-dash-down {
  to {
    background-position: 0 22px;
  }
}
</style>
