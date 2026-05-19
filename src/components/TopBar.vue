<template>
  <header class="topbar">
    <div class="topbar-brand">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 1L3 5v6c0 3.866 2.9 7.197 7 8 4.1-.803 7-4.134 7-8V5L10 1z"
              stroke="#e8a020" stroke-width="1.5" fill="rgba(232,160,32,0.08)"/>
        <path d="M7 10l2 2 4-4" stroke="#e8a020" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Haptic&nbsp;Vest&nbsp;OS
    </div>

    <nav class="topbar-tabs">
      <button
        v-for="tab in tabs"
        :key="tab"
        :class="['tab-btn', activeTab === tab ? 'active' : '']"
        @click="$emit('tab-change', tab)"
      >{{ tab }}</button>
    </nav>

    <div class="topbar-status">
      <div :class="['status-dot', connected ? 'connected' : '']"></div>
      {{ connected ? 'SKINETIC CONNECTED' : 'NO DEVICE CONNECTED' }}
    </div>
  </header>
</template>

<script setup>
defineProps({
  connected:  { type: Boolean, default: false },
  activeTab:  { type: String,  default: 'Actuator Layout' },
  tabs:       { type: Array,   default: () => ['Actuator Layout', 'Patterns', 'Timeline', 'Settings'] },
})
defineEmits(['tab-change'])
</script>

<style scoped>
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 20px;
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}
.topbar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-label);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--gold);
  text-transform: uppercase;
}
.topbar-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-sec);
}
.status-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--text-dim);
  transition: background .3s, box-shadow .3s;
}
.status-dot.connected {
  background: #40e070;
  box-shadow: 0 0 8px rgba(64, 224, 112, 0.5);
}
.topbar-tabs { display: flex; gap: 2px; }
.tab-btn {
  height: 36px;
  padding: 0 16px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--text-sec);
  font-family: var(--font-label);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color .2s, border-color .2s;
}
.tab-btn.active { color: var(--gold); border-bottom-color: var(--gold); }
.tab-btn:hover:not(.active) { color: var(--text-pri); }
</style>
