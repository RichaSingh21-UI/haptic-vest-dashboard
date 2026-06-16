<template>
  <header class="topbar">
    <div class="topbar-brand">
      <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
        <path d="M10 1L3 5v6c0 3.866 2.9 7.197 7 8 4.1-.803 7-4.134 7-8V5L10 1z"
              stroke="var(--gold)" stroke-width="1.5" fill="var(--gold-light)"/>
        <path d="M7 10l2 2 4-4" stroke="var(--gold)" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span>Haptic Vest OS</span>
    </div>

    <!-- Single pattern dropdown -->
    <div class="dropdown-wrap">
      <label class="dropdown-label">Pattern</label>
      <select class="topbar-select" v-model="selectedPattern" @change="$emit('pattern-change', selectedPattern)">
        <option v-for="p in patterns" :key="p.value" :value="p.value">{{ p.label }}</option>
      </select>
    </div>

    <div class="topbar-status">
      <div :class="['status-dot', connected ? 'connected' : '']"></div>
      <span>{{ connected ? 'Skinetic Connected' : 'No Device Connected' }}</span>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
defineProps({ connected: { type: Boolean, default: false } })
defineEmits(['pattern-change'])
// const selectedPattern = ref('boost')
const selectedPattern = defineModel('pattern', {
  // default: 'boost',
  default: '21'
})

// const patterns = [
//   { value: 'boost',     label: '🔥  Boost'     },
//   { value: 'pulse',     label: '⚡  Pulse'     },
//   { value: 'wave',      label: '🌊  Wave'      },
//   { value: 'impact',    label: '💥  Impact'    },
//   { value: 'heartbeat', label: '❤️  Heartbeat' },
// ]

const patterns = [
  { value: '198',     label: 'Shotgun 1'     },
  { value: '199',     label: 'Shotgun 2'     },
  { value: '20',     label: 'Bullet 1'     },
  { value: '21',      label: 'Bullet 2'      },
  { value: '163',      label: 'Pulse'      },
]
</script>

<style scoped>
.topbar {
  display: flex; align-items: center; justify-content: space-between;
  height: 56px; padding: 0 24px;
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  position: sticky; top: 0; z-index: 100;
  gap: 20px;
}
.topbar-brand {
  display: flex; align-items: center; gap: 9px;
  font-family: var(--font-label); font-size: 16px; font-weight: 700;
  letter-spacing: 0.04em; color: var(--text-pri);
}
.dropdown-wrap { display: flex; align-items: center; gap: 10px; }
.dropdown-label {
  font-family: var(--font-ui); font-size: 13px; font-weight: 500;
  color: var(--text-sec); white-space: nowrap;
}
.topbar-select {
  height: 34px; padding: 0 32px 0 12px;
  background: var(--bg-input);
  border: 1px solid var(--border-hi); border-radius: var(--radius-sm);
  color: var(--text-pri); font-family: var(--font-ui); font-size: 13px; font-weight: 500;
  cursor: pointer; outline: none; appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%236b7280' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 10px center;
  transition: border-color .15s, box-shadow .15s;
  box-shadow: var(--shadow-sm);
}
.topbar-select:hover  { border-color: var(--gold); }
.topbar-select:focus  { border-color: var(--cyan); box-shadow: 0 0 0 3px var(--cyan-glow); }
.topbar-status {
  display: flex; align-items: center; gap: 8px;
  font-family: var(--font-ui); font-size: 13px; color: var(--text-sec);
}
.status-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--border-hi); transition: background .3s, box-shadow .3s; }
.status-dot.connected { background: var(--green); box-shadow: 0 0 6px rgba(22,163,74,0.4); }
</style>
