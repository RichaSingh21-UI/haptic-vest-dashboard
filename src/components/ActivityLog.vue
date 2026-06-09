<template>
  <div class="log-list">
    <div class="log-entry" v-for="(e, i) in log" :key="i">
      <span class="log-time">{{ e.time }}</span>
      <span :class="['log-msg', e.type]">{{ e.msg }}</span>
    </div>
    <div v-if="!log.length" class="log-empty">No events yet</div>
  </div>
</template>
<script setup>
defineProps({ log: { type: Array, default: () => [] } })
</script>
<style scoped>
.log-list {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 8px 10px; font-family: var(--font-mono); font-size: 10px;
  max-height: 88px; overflow-y: auto; display: flex; flex-direction: column; gap: 3px;
}
.log-entry { display: flex; gap: 8px; }
.log-time  { color: var(--text-dim); flex-shrink: 0; }
.log-msg   { color: var(--text-sec); }
.log-msg.fire { color: var(--red); font-weight: 600; }
.log-msg.pq   { color: var(--gold); }
.log-empty { color: var(--text-dim); font-size: 11px; }
</style>
