<template>
  <header class="topbar">
    <div class="topbar-brand">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 1L3 5v6c0 3.866 2.9 7.197 7 8 4.1-.803 7-4.134 7-8V5L10 1z" stroke="#e8a020" stroke-width="1.5" fill="rgba(232,160,32,0.08)"/>
        <path d="M7 10l2 2 4-4" stroke="#e8a020" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Haptic&nbsp;Vest&nbsp;OS
    </div>
    <!-- DROPDOWN (change #4) -->
    <div class="topbar-center">
      <div class="dropdown-wrap">
        <label class="dropdown-label">Pattern</label>
        <select class="topbar-select" v-model="selectedPattern" @change="$emit('pattern-change', selectedPattern)">
          <option v-for="p in patterns" :key="p.value" :value="p.value">{{ p.label }}</option>
        </select>
      </div>
      <div class="dropdown-wrap">
        <label class="dropdown-label">Layout</label>
        <select class="topbar-select" v-model="selectedLayout" @change="$emit('layout-change', selectedLayout)">
          <option value="skinetic">Skinetic</option>
          <option value="custom">Custom</option>
        </select>
      </div>
      <div class="dropdown-wrap">
        <label class="dropdown-label">Active Zone</label>
        <select class="topbar-select" v-model="selectedZone" @change="$emit('zone-change', selectedZone)">
          <option value="upperFront">Upper Front</option>
          <option value="lowerFront">Lower Front</option>
          <option value="upperBack">Upper Back</option>
          <option value="lowerBack">Lower Back</option>
        </select>
      </div>
    </div>
    <div class="topbar-status">
      <div :class="['status-dot', connected ? 'connected' : '']"></div>
      {{ connected ? 'SKINETIC CONNECTED' : 'NO DEVICE CONNECTED' }}
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
defineProps({ connected: { type: Boolean, default: false } })
defineEmits(['pattern-change', 'layout-change', 'zone-change'])
const selectedPattern = ref('boost')
const selectedLayout  = ref('skinetic')
const selectedZone    = ref('upperFront')
const patterns = [
  { value: 'boost',    label: '🔥 Boost'     },
  { value: 'pulse',    label: '⚡ Pulse'     },
  { value: 'wave',     label: '🌊 Wave'      },
  { value: 'impact',   label: '💥 Impact'    },
  { value: 'heartbeat',label: '❤️ Heartbeat' },
]
</script>

<style scoped>
.topbar {
  display:flex; align-items:center; justify-content:space-between;
  height:52px; padding:0 20px; background:var(--bg-panel);
  border-bottom:1px solid var(--border); position:sticky; top:0; z-index:100;
}
.topbar-brand {
  display:flex; align-items:center; gap:10px;
  font-family:var(--font-label); font-size:14px; font-weight:700;
  letter-spacing:0.12em; color:var(--gold); text-transform:uppercase; white-space:nowrap;
}
.topbar-center { display:flex; align-items:center; gap:16px; }
.dropdown-wrap { display:flex; align-items:center; gap:8px; }
.dropdown-label {
  font-family:var(--font-label); font-size:10px; font-weight:700;
  letter-spacing:0.12em; text-transform:uppercase; color:var(--text-dim); white-space:nowrap;
}
.topbar-select {
  height:30px; padding:0 28px 0 10px; background:var(--bg-card);
  border:1px solid var(--border-hi); border-radius:var(--radius);
  color:var(--text-pri); font-family:var(--font-label); font-size:11px;
  font-weight:600; letter-spacing:0.06em; cursor:pointer; outline:none;
  appearance:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%236b7a90' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat:no-repeat; background-position:right 8px center;
  transition:border-color .2s;
}
.topbar-select:hover { border-color:var(--gold); }
.topbar-select:focus { border-color:var(--cyan); }
.topbar-select option { background:var(--bg-card); }
.topbar-status {
  display:flex; align-items:center; gap:8px;
  font-family:var(--font-mono); font-size:11px; color:var(--text-sec); white-space:nowrap;
}
.status-dot { width:7px; height:7px; border-radius:50%; background:var(--text-dim); transition:background .3s,box-shadow .3s; }
.status-dot.connected { background:#40e070; box-shadow:0 0 8px rgba(64,224,112,0.5); }
</style>
