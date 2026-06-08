<template>
  <div class="log-list">
    <div class="log-entry" v-for="(e,i) in log" :key="i">
      <span class="log-time">{{ e.time }}</span>
      <span :class="['log-msg', e.type]">{{ e.msg }}</span>
    </div>
    <div v-if="!log.length" class="log-empty">No events yet...</div>
  </div>
</template>
<script setup>
defineProps({ log: { type: Array, default: () => [] } })
</script>
<style scoped>
.log-list { background:var(--bg-card); border:1px solid var(--border); border-radius:var(--radius); padding:8px; font-family:var(--font-mono); font-size:10px; color:var(--text-sec); max-height:90px; overflow-y:auto; display:flex; flex-direction:column; gap:2px; }
.log-entry { display:flex; gap:8px; }
.log-time  { color:var(--text-dim); flex-shrink:0; }
.log-msg.fire { color:var(--red); }
.log-msg.pq   { color:var(--gold); }
.log-empty { color:var(--text-dim); font-size:9px; }
</style>
