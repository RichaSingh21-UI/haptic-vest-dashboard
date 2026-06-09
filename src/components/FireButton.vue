<template>
  <button :class="['fire-btn', firing ? 'firing' : '']" @click="handleFire">
    <span>🔥</span> Fire
  </button>
</template>
<script setup>
import { ref } from 'vue'
const emit = defineEmits(['fire'])
const firing = ref(false)
function handleFire() {
  if (firing.value) return
  firing.value = true; emit('fire')
  setTimeout(() => { firing.value = false }, 500)
}
</script>
<style scoped>
.fire-btn {
  width: 100%; height: 48px; border: none; border-radius: var(--radius);
  background: var(--red); color: #fff;
  font-family: var(--font-ui); font-size: 14px; font-weight: 600;
  letter-spacing: 0.04em; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  box-shadow: 0 2px 8px rgba(220,38,38,0.35);
  transition: background .15s, transform .1s, box-shadow .15s;
}
.fire-btn:hover  { background: #b91c1c; box-shadow: 0 4px 16px rgba(220,38,38,0.45); }
.fire-btn:active { transform: scale(0.97); }
.fire-btn.firing { animation: flash .4s ease; }
@keyframes flash {
  0%   { box-shadow: 0 0 0 0 rgba(220,38,38,0); }
  40%  { box-shadow: 0 0 0 10px rgba(220,38,38,0.3); }
  100% { box-shadow: 0 4px 16px rgba(220,38,38,0.4); }
}
</style>
