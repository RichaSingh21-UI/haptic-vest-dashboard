<template>
  <div class="pq-row">
    <div class="pq-label-wrap">
      <span class="pq-label">PQ Mode</span>
      <span :class="['pq-state', modelValue ? 'on' : '']">
        {{ modelValue ? 'ENABLED — HIGH FIDELITY' : 'DISABLED — STANDARD' }}
      </span>
    </div>
    <label class="toggle-wrap">
      <input type="checkbox" :checked="modelValue" @change="$emit('update:modelValue', $event.target.checked)"/>
      <div class="toggle-track">
        <div class="toggle-thumb"></div>
      </div>
    </label>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.pq-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 10px 14px;
}
.pq-label-wrap { display: flex; flex-direction: column; gap: 2px; }
.pq-label {
  font-family: var(--font-label);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-pri);
}
.pq-state {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-sec);
  transition: color .3s;
}
.pq-state.on { color: var(--gold); }

/* Toggle */
.toggle-wrap {
  position: relative;
  width: 44px; height: 24px;
  cursor: pointer;
  flex-shrink: 0;
}
.toggle-wrap input { display: none; }
.toggle-track {
  position: absolute; inset: 0;
  background: var(--border-hi);
  border-radius: 12px;
  transition: background .25s, box-shadow .25s;
}
.toggle-wrap input:checked ~ .toggle-track {
  background: var(--gold-dim);
  box-shadow: 0 0 12px var(--gold-glow);
}
.toggle-thumb {
  position: absolute;
  top: 3px; left: 3px;
  width: 18px; height: 18px;
  background: var(--text-sec);
  border-radius: 50%;
  transition: transform .25s, background .25s;
}
.toggle-wrap input:checked ~ .toggle-track .toggle-thumb {
  transform: translateX(20px);
  background: var(--gold);
}
</style>
