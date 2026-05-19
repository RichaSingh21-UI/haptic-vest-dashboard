<template>
  <div class="bottom-bar">
    <!-- Stat readouts -->
    <div class="bottom-left">
      <div class="bottom-stat" v-for="stat in stats" :key="stat.label">
        {{ stat.label }} <span class="bottom-stat-val">{{ stat.value }}</span>
      </div>
    </div>

    <!-- Playback controls -->
    <div class="playback">
      <button class="pb-btn" title="Previous">⏮</button>
      <button class="pb-btn play-btn" @click="$emit('fire')" title="Fire">▶</button>
      <button class="pb-btn" title="Loop">↻</button>
      <button class="pb-btn" title="Next">⏭</button>
    </div>

    <!-- Device info -->
    <div class="bottom-right">
      SKINETIC &nbsp;·&nbsp; ACTUATOR LAYOUT &nbsp;·&nbsp;
      <span :style="pqOn ? 'color:var(--gold)' : ''">PQ {{ pqOn ? 'ON' : 'OFF' }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  stats: { type: Array,   default: () => [] },
  pqOn:  { type: Boolean, default: false },
})
defineEmits(['fire'])
</script>

<style scoped>
.bottom-bar {
  height: 44px;
  background: var(--bg-panel);
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  flex-shrink: 0;
  position: relative;
  z-index: 10;
}
.bottom-left {
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-sec);
}
.bottom-stat { display: flex; align-items: center; gap: 6px; }
.bottom-stat-val { color: var(--gold); font-size: 11px; }

.playback { display: flex; align-items: center; gap: 6px; }
.pb-btn {
  width: 28px; height: 28px;
  border-radius: 4px;
  border: 1px solid var(--border-hi);
  background: var(--bg-card);
  color: var(--text-sec);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color .15s, border-color .15s, background .15s;
  font-size: 10px;
}
.pb-btn:hover { color: var(--text-pri); border-color: var(--gold); }
.pb-btn.play-btn { background: var(--gold-dim); border-color: var(--gold); color: var(--gold); }
.pb-btn.play-btn:hover { background: var(--gold); color: #000; }

.bottom-right {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-dim);
}
</style>
