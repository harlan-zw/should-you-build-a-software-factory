<script setup lang="ts">
import { defineSlide } from '#imports'

/**
 * Drawn directly from `packages/harlan-github-agent/bin/harlan-github-agent-indicator`:
 * the Cinnamon AyatanaAppIndicator3 tray pill, main GTK menu, and Hogwild submenu.
 */
interface MenuRow {
  kind: 'section' | 'status' | 'action' | 'submenu' | 'sep'
  label?: string
  icon?: string
  dot?: 'green' | 'amber'
  active?: boolean
}

const mainMenu: MenuRow[] = [
  { kind: 'section', label: 'Harlan GitHub Agent' },
  { kind: 'status', dot: 'green', label: '3 agents running · 12 in Queue' },
  { kind: 'action', icon: 'i-lucide-external-link', label: 'Open dashboard' },
  { kind: 'sep' },
  { kind: 'section', label: 'Hosts' },
  { kind: 'submenu', label: 'Hogwild · 2 of 4 running', active: true },
  { kind: 'status', label: 'Hogwild memory · 24 / 42 GiB' },
  { kind: 'submenu', label: 'Desktop · 1 of 2 running' },
  { kind: 'status', label: 'Desktop memory · 8 / 16 GiB' },
  { kind: 'sep' },
  { kind: 'section', label: 'Work and limits' },
  { kind: 'status', label: 'Weekly Codex limit · 64% left · 15% Reserve · resets in 2d 6h' },
  { kind: 'submenu', label: 'Queue · 12' },
  { kind: 'sep' },
  { kind: 'section', label: 'Controls' },
  { kind: 'submenu', label: 'Agent provider · opencode · opencode-go/glm-5.3-flash · high' },
  { kind: 'submenu', icon: 'i-lucide-pause', label: 'Pause agents' },
  { kind: 'action', icon: 'i-lucide-rotate-cw', label: 'Restart after current work' },
]

const activeAgents = [
  { role: 'Adversarial review', pct: '65%', target: 'unjs/unhead #1104' },
  { role: 'Repair', pct: '40%', target: 'harlan-zw/nuxt-seo #726' },
]

const slots = [0, 1, 2, 3, 4]
const selectedSlot = 4

defineSlide({
  title: 'In my system bar',
  chapter: 'How',
  loop: 'factory',
})
</script>

<template>
  <DeckChip class="deck-corner deck-fade" owner="factory" mono size="meta">
    Layer 2 · Hogwild fleet tray · pulld logs in Actions [logs]
  </DeckChip>
  <DeckHeading size="md">
    In my system bar
  </DeckHeading>
  <div class="desktop deck-panel deck-rise" role="img" aria-label="Cinnamon desktop system bar showing the Harlan GitHub Agent indicator (3 running) with its dropdown menu open: Hogwild 2 of 4 running with submenu listing Adversarial review on unjs/unhead #1104 and Repair on harlan-zw/nuxt-seo #726, Desktop 1 of 2 running, memory usage, weekly Codex limit with 15% reserve, queue count, model provider, pause, and restart controls.">
    <header class="panel" aria-hidden="true">
      <div class="panel-left">
        <span class="win active-win"><UIcon name="i-lucide-terminal" class="panel-ico" />Ghostty</span>
        <span class="win"><UIcon name="i-simple-icons-github" class="panel-ico" />harlan-agent-kit</span>
      </div>
      <div class="panel-right">
        <span class="sys-stat">48°C</span>
        <UIcon name="i-lucide-wifi" class="panel-ico muted" />
        <UIcon name="i-lucide-volume-2" class="panel-ico muted" />
        <span class="tray-pill">
          <img src="/sources/sydney/harlan-github-agent.png" alt="" width="24" height="24" class="tray-avatar">
          <span class="dot green" />
          <span>3</span>
        </span>
        <span class="clock">Thu 17:36</span>
      </div>
    </header>

    <div class="workspace" aria-hidden="true">
      <!-- Quiet desktop backdrop on the left so the open tray menus sit in real context. -->
      <div class="bg-term">
        <div class="bg-term-bar">
          <span class="bg-dot" /><span class="bg-dot" /><span class="bg-dot" />
          <span class="bg-title">~/pkg/harlan-agent-kit</span>
        </div>
        <div class="bg-term-body">
          <p><span class="p">❯</span> git status -sb</p>
          <p class="dim">
            ## main...origin/main
          </p>
          <p><span class="p">❯</span> pnpm test</p>
          <p class="ok">
            ✓ 75 passed (6 files)
          </p>
        </div>
      </div>

      <div class="menus">
        <div class="gtk-menu submenu deck-fade" :style="{ '--i': 2 }">
          <p v-for="agent in activeAgents" :key="agent.target" class="row interactive">
            <span class="row-main">
              <span class="dot green" />
              <span class="agent-role">{{ agent.role }}</span>
              <span class="agent-sep">·</span>
              <span class="agent-pct">{{ agent.pct }}</span>
              <span class="agent-sep">·</span>
              <span class="agent-target">{{ agent.target }}</span>
            </span>
            <UIcon name="i-lucide-chevron-right" class="chev" />
          </p>
          <hr class="sep">
          <p class="row section">
            Agent slots
          </p>
          <p v-for="count in slots" :key="count" class="row slot" :class="{ chosen: count === selectedSlot }">
            <span class="radio" :data-on="count === selectedSlot || undefined">{{ count === selectedSlot ? '●' : '○' }}</span>
            <span class="slot-num">{{ count }}</span>
            <span v-if="count === selectedSlot" class="slot-tag">current</span>
          </p>
          <p class="row muted hint">
            Host memory suggests 4 (8 GiB each)
          </p>
        </div>

        <div class="gtk-menu main deck-fade" :style="{ '--i': 1 }">
          <template v-for="(item, idx) in mainMenu" :key="idx">
            <hr v-if="item.kind === 'sep'" class="sep">
            <p v-else-if="item.kind === 'section'" class="row section">
              {{ item.label }}
            </p>
            <p v-else-if="item.kind === 'status'" class="row muted">
              <span class="row-main">
                <span v-if="item.dot" class="dot" :class="item.dot" />
                <span>{{ item.label }}</span>
              </span>
            </p>
            <p v-else-if="item.kind === 'action'" class="row interactive">
              <span class="row-main">
                <UIcon v-if="item.icon" :name="item.icon" class="row-ico" />
                <span>{{ item.label }}</span>
              </span>
            </p>
            <p v-else class="row interactive" :class="{ active: item.active }">
              <span class="row-main">
                <UIcon v-if="item.icon" :name="item.icon" class="row-ico" />
                <span>{{ item.label }}</span>
              </span>
              <UIcon name="i-lucide-chevron-right" class="chev" />
            </p>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.desktop {
  position: relative;
  display: grid;
  grid-template-rows: 54px minmax(0, 1fr);
  width: 100%;
  height: 736px;
  margin-top: var(--deck-s-4);
  overflow: hidden;
  border-color: var(--ui-border-accented);
  background:
    radial-gradient(circle at 82% 8%, color-mix(in oklab, var(--deck-factory) 16%, transparent), transparent 44%),
    linear-gradient(180deg, color-mix(in oklab, var(--ui-bg-elevated) 78%, var(--ui-bg)), var(--ui-bg));
}

.panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  border-bottom: 1px solid var(--ui-border-accented);
  background: color-mix(in oklab, var(--ui-bg) 90%, black);
  font-family: var(--font-sans);
  font-size: 18px;
}

.panel-left,
.panel-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.win {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 7px;
  background: color-mix(in oklab, var(--ui-bg-elevated) 55%, transparent);
  color: var(--ui-text-dimmed);
  font-size: 16px;
}

.active-win {
  background: color-mix(in oklab, var(--ui-bg-elevated) 92%, transparent);
  color: var(--ui-text-toned);
}

.panel-ico {
  width: 18px;
  height: 18px;
}

.panel-ico.muted,
.sys-stat {
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 16px;
}

.tray-pill {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  height: 36px;
  padding: 0 13px 0 8px;
  border: 1px solid var(--deck-factory);
  border-radius: 8px;
  background: color-mix(in oklab, var(--deck-factory) 22%, var(--ui-bg-elevated));
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 600;
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--deck-factory) 16%, transparent);
}

.tray-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}

.clock {
  color: var(--ui-text-highlighted);
  font-family: var(--font-mono);
  font-size: 17px;
  font-weight: 500;
}

.workspace {
  position: relative;
  min-height: 0;
}

.bg-term {
  position: absolute;
  top: 28px;
  left: 32px;
  width: 560px;
  border: 1px solid color-mix(in oklab, var(--ui-border) 60%, transparent);
  border-radius: 12px;
  background: color-mix(in oklab, var(--ui-bg) 70%, black);
  opacity: 0.42;
  pointer-events: none;
}

.bg-term-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid color-mix(in oklab, var(--ui-border) 50%, transparent);
}

.bg-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ui-border-accented);
}

.bg-title {
  margin-left: 8px;
  color: var(--ui-text-dimmed);
  font-family: var(--font-mono);
  font-size: 14px;
}

.bg-term-body {
  display: grid;
  gap: 8px;
  padding: 18px 20px 26px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 16px;
  line-height: 1.5;
}

.bg-term-body .p {
  color: var(--deck-factory);
}

.bg-term-body .dim {
  color: var(--ui-text-dimmed);
}

.bg-term-body .ok {
  color: #34d399;
}

.menus {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 10px;
  padding: 8px 64px 0 32px;
}

.gtk-menu {
  padding: 10px 0;
  border: 1px solid var(--ui-border-accented);
  border-radius: 12px;
  background: color-mix(in oklab, var(--ui-bg-elevated) 95%, black);
  box-shadow: 0 24px 56px rgba(0, 0, 0, 0.62);
  font-family: var(--font-sans);
  font-size: 19px;
  line-height: 1.25;
}

.gtk-menu.main {
  width: 700px;
}

/* Flush with the highlighted "Hogwild · 2 of 4 running" row on the right menu. */
.gtk-menu.submenu {
  width: 620px;
  margin-top: 144px;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 6px 20px;
  color: var(--ui-text-highlighted);
  white-space: nowrap;
}

.row-main {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.row-ico {
  flex: none;
  width: 17px;
  height: 17px;
  color: var(--ui-text-toned);
}

.row.section {
  padding-top: 6px;
  padding-bottom: 4px;
  color: var(--ui-text-toned);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.row.muted {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 16px;
}

.row.active {
  background: color-mix(in oklab, var(--deck-factory) 28%, transparent);
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.row.slot {
  justify-content: flex-start;
  gap: 12px;
  padding-block: 5px;
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 17px;
}

.row.slot.chosen {
  background: color-mix(in oklab, var(--deck-factory) 14%, transparent);
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.slot-tag {
  margin-left: auto;
  padding: 2px 8px;
  border: 1px solid color-mix(in oklab, var(--deck-factory) 55%, transparent);
  border-radius: 999px;
  color: var(--deck-factory);
  font-size: 13px;
  font-weight: 500;
}

.row.hint {
  margin-top: 4px;
  padding-top: 8px;
  border-top: 1px solid color-mix(in oklab, var(--ui-border) 60%, transparent);
  color: var(--ui-text-dimmed);
  font-size: 15px;
}

.agent-role {
  color: var(--ui-text-highlighted);
  font-weight: 600;
}

.agent-sep {
  color: var(--ui-text-dimmed);
}

.agent-pct {
  color: #34d399;
  font-family: var(--font-mono);
  font-size: 17px;
  font-weight: 600;
}

.agent-target {
  color: var(--ui-text-toned);
  font-family: var(--font-mono);
  font-size: 17px;
}

.radio {
  width: 16px;
  color: var(--ui-text-dimmed);
  font-size: 16px;
  text-align: center;
}

.radio[data-on] {
  color: var(--deck-factory);
}

.dot {
  flex: none;
  width: 11px;
  height: 11px;
  border-radius: 50%;
}

.dot.green {
  background: #34d399;
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.55);
}

.chev {
  flex: none;
  width: 18px;
  height: 18px;
  color: var(--ui-text-dimmed);
}

.row.active .chev {
  color: var(--ui-text-highlighted);
}

.sep {
  height: 1px;
  margin: 8px 16px;
  border: 0;
  background: color-mix(in oklab, var(--ui-border-accented) 75%, transparent);
}
</style>
