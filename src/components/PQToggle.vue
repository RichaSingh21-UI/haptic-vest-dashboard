<template>
  <div class="pq-row">
    <div class="pq-info">
      <span class="pq-label">Processing Quality</span>
      <span :class="['pq-state', modelValue ? 'on' : '']">
        {{ modelValue ? 'High Fidelity' : 'Standard' }}
      </span>
    </div>
    <label class="toggle-wrap">
      <input type="checkbox" :checked="modelValue"
             @change="$emit('update:modelValue', $event.target.checked)"/>
      <div class="toggle-track"><div class="toggle-thumb"></div></div>
    </label>
  </div>
</template>

<script setup>
defineProps({ modelValue: { type: Boolean, default: false } })
defineEmits(['update:modelValue'])
</script>

<style scoped>
.pq-row {
  display: flex; align-items: center; justify-content: space-between;
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 11px 14px;
  box-shadow: var(--shadow-sm);
}
.pq-info { display: flex; flex-direction: column; gap: 2px; }
.pq-label { font-family: var(--font-ui); font-size: 13px; font-weight: 500; color: var(--text-pri); }
.pq-state { font-family: var(--font-ui); font-size: 11px; color: var(--text-dim); transition: color .2s; }
.pq-state.on { color: var(--gold); font-weight: 500; }

.toggle-wrap { position: relative; width: 44px; height: 24px; cursor: pointer; flex-shrink: 0; }
.toggle-wrap input { display: none; }
.toggle-track {
  position: absolute; inset: 0; background: var(--border-hi);
  border-radius: 12px; transition: background .25s;
}
.toggle-wrap input:checked ~ .toggle-track { background: var(--gold); }
.toggle-thumb {
  position: absolute; top: 3px; left: 3px; width: 18px; height: 18px;
  background: #fff; border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  transition: transform .25s;
}
.toggle-wrap input:checked ~ .toggle-track .toggle-thumb { transform: translateX(20px); }
</style>
