<template>
  <button :class="['fire-btn', firing ? 'firing' : '']" @click="handleFire">
    <span class="fire-icon">🔥</span>FIRE
  </button>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['fire'])
const firing = ref(false)

function handleFire() {
  if (firing.value) return
  firing.value = true
  emit('fire')
  setTimeout(() => { firing.value = false }, 600)
}
</script>

<style scoped>
.fire-btn {
  width: 100%;
  height: 56px;
  border: none;
  border-radius: var(--radius);
  background: linear-gradient(135deg, #8b1a1a 0%, #c0260b 60%, #e03535 100%);
  color: #fff;
  font-family: var(--font-label);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: transform .12s, box-shadow .2s;
  box-shadow: 0 4px 20px rgba(200, 38, 11, 0.3), inset 0 1px 0 rgba(255,255,255,0.15);
}
.fire-btn::before {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, rgba(255,255,255,.08), transparent 50%);
}
.fire-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 28px rgba(224, 53, 53, 0.5), inset 0 1px 0 rgba(255,255,255,.2);
}
.fire-btn:active {
  transform: translateY(1px) scale(0.98);
  box-shadow: 0 2px 10px rgba(224, 53, 53, 0.4);
}
.fire-btn.firing {
  animation: fireFlash .4s ease;
}
@keyframes fireFlash {
  0%   { box-shadow: 0 0 0 0 rgba(224,53,53,0); }
  30%  { box-shadow: 0 0 40px 12px rgba(224,53,53,0.7); }
  100% { box-shadow: 0 6px 28px rgba(224,53,53,0.4); }
}
.fire-icon { margin-right: 8px; font-size: 16px; }
</style>
