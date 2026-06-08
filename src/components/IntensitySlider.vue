<template>
  <div class="slider-row">
    <div class="slider-header">
      <span :class="['slider-name', isGlobal ? 'global' : '', disabled ? 'dimmed' : '']">{{ label }}</span>
      <span class="slider-val">{{ modelValue }}</span>
    </div>
    <div class="slider-track-wrap">
      <input type="range" min="0" max="100"
        :value="modelValue"
        :class="isGlobal ? 'global-slider' : 'zone-slider'"
        :style="`--pct:${modelValue}%`"
        :disabled="disabled"
        @input="$emit('update:modelValue', Number($event.target.value))"
      />
      <div v-if="disabled" class="lock-icon">🔒</div>
    </div>
  </div>
</template>
<script setup>
defineProps({
  label:      { type: String,  required: true },
  modelValue: { type: Number,  default: 50 },
  isGlobal:   { type: Boolean, default: false },
  disabled:   { type: Boolean, default: false },
})
defineEmits(['update:modelValue'])
</script>
<style scoped>
.slider-row { display:flex; flex-direction:column; gap:6px; }
.slider-header { display:flex; justify-content:space-between; align-items:center; }
.slider-name { font-family:var(--font-label); font-size:11px; font-weight:600; letter-spacing:0.1em; text-transform:uppercase; color:var(--text-pri); transition:color .2s; }
.slider-name.global { color:var(--cyan); }
.slider-name.dimmed { color:var(--text-dim); }
.slider-val { font-family:var(--font-mono); font-size:11px; color:var(--text-sec); min-width:28px; text-align:right; }
.slider-track-wrap { position:relative; }
.lock-icon { position:absolute; right:0; top:50%; transform:translateY(-50%); font-size:9px; opacity:0.5; pointer-events:none; }
input[type=range] { -webkit-appearance:none; appearance:none; width:100%; height:3px; border-radius:2px; outline:none; cursor:pointer; }
input[type=range]:disabled { cursor:not-allowed; opacity:0.35; }
input[type=range].global-slider { background:linear-gradient(to right,var(--cyan) 0%,var(--cyan) var(--pct),var(--border-hi) var(--pct),var(--border-hi) 100%); }
input[type=range].zone-slider   { background:linear-gradient(to right,var(--gold) 0%,var(--gold) var(--pct),var(--border-hi) var(--pct),var(--border-hi) 100%); }
input[type=range].zone-slider:disabled { background:var(--border); }
input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:14px; height:14px; border-radius:50%; background:#fff; box-shadow:0 0 0 2px var(--border-hi),0 2px 6px rgba(0,0,0,.5); transition:transform .15s; }
input[type=range].global-slider::-webkit-slider-thumb { box-shadow:0 0 0 2px var(--cyan),0 0 10px var(--cyan-glow); }
input[type=range].zone-slider:not(:disabled)::-webkit-slider-thumb { box-shadow:0 0 0 2px var(--gold),0 0 10px var(--gold-glow); }
input[type=range]:not(:disabled):hover::-webkit-slider-thumb { transform:scale(1.15); }
</style>
