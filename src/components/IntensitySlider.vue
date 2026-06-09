<template>
  <div class="slider-row">
    <div class="slider-header">
      <span :class="['slider-name', isGlobal ? 'global' : '']">{{ label }}</span>
      <span class="slider-val">{{ modelValue }}<small>%</small></span>
    </div>
    <input type="range" min="0" max="100"
      :value="modelValue"
      :class="isGlobal ? 'global-slider' : 'zone-slider'"
      :style="`--pct:${modelValue}%`"
      @input="$emit('update:modelValue', Number($event.target.value))"
    />
  </div>
</template>

<script setup>
defineProps({
  label:      { type: String,  required: true },
  modelValue: { type: Number,  default: 50 },
  isGlobal:   { type: Boolean, default: false },
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.slider-row    { display: flex; flex-direction: column; gap: 7px; }
.slider-header { display: flex; justify-content: space-between; align-items: center; }
.slider-name {
  font-family: var(--font-ui); font-size: 12px; font-weight: 500; color: var(--text-sec);
}
.slider-name.global { color: var(--cyan); font-weight: 600; }
.slider-val {
  font-family: var(--font-mono); font-size: 12px; font-weight: 600;
  color: var(--text-pri); min-width: 36px; text-align: right;
}
.slider-val small { font-size: 10px; color: var(--text-dim); margin-left: 1px; }

input[type=range] {
  -webkit-appearance: none; appearance: none;
  width: 100%; height: 4px; border-radius: 2px; outline: none; cursor: pointer;
}
input[type=range].global-slider {
  background: linear-gradient(to right, var(--cyan) 0%, var(--cyan) var(--pct), var(--border) var(--pct), var(--border) 100%);
}
input[type=range].zone-slider {
  background: linear-gradient(to right, var(--gold) 0%, var(--gold) var(--pct), var(--border) var(--pct), var(--border) 100%);
}
input[type=range]::-webkit-slider-thumb {
  -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%;
  background: #fff; border: 2px solid var(--border-hi);
  box-shadow: 0 1px 4px rgba(0,0,0,0.15); transition: transform .15s, border-color .15s;
}
input[type=range].global-slider::-webkit-slider-thumb { border-color: var(--cyan); }
input[type=range].zone-slider::-webkit-slider-thumb   { border-color: var(--gold); }
input[type=range]:hover::-webkit-slider-thumb { transform: scale(1.2); }
</style>
