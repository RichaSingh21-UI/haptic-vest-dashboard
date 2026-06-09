<template>
  <div class="bottom-bar">
    <div class="bottom-stats">
      <div class="stat" v-for="s in stats" :key="s.label">
        <span class="stat-label">{{ s.label }}</span>
        <span class="stat-val">{{ s.value }}</span>
      </div>
    </div>
    <div class="playback">
      <button class="pb-btn">⏮</button>
      <button class="pb-btn primary" @click="$emit('fire')">▶</button>
      <button class="pb-btn">↻</button>
      <button class="pb-btn">⏭</button>
    </div>
    <div class="bottom-info">
      Skinetic &nbsp;·&nbsp;
      <span :style="pqOn ? 'color:var(--gold);font-weight:600' : ''">PQ {{ pqOn ? 'ON' : 'OFF' }}</span>
    </div>
  </div>
</template>
<script setup>
defineProps({ stats: { type: Array, default: () => [] }, pqOn: { type: Boolean, default: false } })
defineEmits(['fire'])
</script>
<style scoped>
.bottom-bar {
  height: 48px; background: var(--bg-panel); border-top: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px; flex-shrink: 0; box-shadow: 0 -1px 3px rgba(0,0,0,0.04);
}
.bottom-stats { display: flex; gap: 20px; }
.stat { display: flex; align-items: center; gap: 6px; }
.stat-label { font-family: var(--font-ui); font-size: 11px; font-weight: 500; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.06em; }
.stat-val { font-family: var(--font-mono); font-size: 12px; font-weight: 600; color: var(--gold); }
.playback { display: flex; gap: 6px; }
.pb-btn {
  width: 30px; height: 30px; border-radius: var(--radius-sm);
  border: 1px solid var(--border); background: var(--bg-card);
  color: var(--text-sec); cursor: pointer; font-size: 11px;
  transition: all .15s; display: flex; align-items: center; justify-content: center;
}
.pb-btn:hover  { border-color: var(--gold); color: var(--gold); }
.pb-btn.primary { background: var(--gold); border-color: var(--gold); color: #fff; }
.pb-btn.primary:hover { background: #b8700a; }
.bottom-info { font-family: var(--font-ui); font-size: 12px; color: var(--text-dim); }
</style>
