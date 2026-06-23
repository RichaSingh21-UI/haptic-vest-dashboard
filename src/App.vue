<template>
  <div class="app-root">
    <TopBar v-model:pattern="selectedPattern" :connected="connected" @pattern-change="onPatternChange"/>

    <div class="shell">
      <!-- ── SIDEBAR ── -->
      <aside class="sidebar">

        <!-- Section label helper used inline below -->

        <!-- Global intensity -->
        <div class="sidebar-section">
          <p class="s-label">Global Intensity</p>
          <div class="ring-wrap">
            <div class="ring">
              <svg viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="30" fill="none" stroke="var(--border)" stroke-width="7"/>
                <circle cx="40" cy="40" r="30" fill="none" stroke="var(--cyan)"
                  stroke-width="7" stroke-linecap="round"
                  :stroke-dasharray="`${(sliders.global/100)*188.5} 188.5`"
                  style="transition:stroke-dasharray .2s; transform:rotate(-90deg); transform-origin:50% 50%"/>
              </svg>
              <div class="ring-val">{{ sliders.global }}<small>%</small></div>
            </div>
          </div>
          <IntensitySlider label="Global" :is-global="true"
            v-model="sliders.global" @update:model-value="onGlobalSlider"/>
        </div>

        <div class="divider"/>

        <!-- Zone sliders — ALL always enabled, global syncs them all -->
        <div class="sidebar-section">
          <p class="s-label">Zone Intensity</p>
          <div class="slider-group">
            <IntensitySlider v-for="z in zoneSliders" :key="z.key"
              :label="z.label" v-model="sliders[z.key]"
              @update:model-value="addLog(`${z.label} → ${sliders[z.key]}%`, '')"/>
          </div>
        </div>

        <div class="divider"/>

        <!-- PQ + Fire -->
        <div class="sidebar-section">
          <p class="s-label">Priority Queue</p>
          <!-- <PQToggle v-model="pqOn" @update:model-value="addLog(`PQ ${pqOn ? 'ON' : 'OFF'}`, 'pq')"/> -->
          <PQToggle v-model="pqOn" @update:model-value="onPqChange"/>
        </div>

        <div class="sidebar-section">
          <p class="s-label">Trigger</p>
          <FireButton @fire="onFire"/>
        </div>

        <!-- Device info -->
        <div class="sidebar-section">
          <p class="s-label">Device Info</p>
          <div class="device-card">
            <div class="d-row"><span>Layout</span>    <span class="d-val">Skinetic</span></div>
            <div class="d-row"><span>Actuators</span> <span class="d-val">{{ totalActuators }}</span></div>
            <div class="d-row"><span>Active</span>    <span class="d-val gold">{{ activeActuators }}</span></div>
            <div class="d-row"><span>PQ</span>        <span :class="['d-val', pqOn ? 'gold' : '']">{{ pqOn ? 'ON' : 'OFF' }}</span></div>
          </div>
        </div>

        <!-- Log -->
        <div class="sidebar-section">
          <p class="s-label">Activity Log</p>
          <ActivityLog :log="log"/>
        </div>

      </aside>

      <!-- ── CANVAS ── -->
      <main class="canvas">
        <div class="canvas-inner">
          <div class="vests-row">
            <VestSvg side="front" :actuators="frontActuators"
              :pq-on="pqOn"
              @toggle="id => onToggle('front', id)"/>
            <VestSvg side="back"  :actuators="backActuators"
              :pq-on="pqOn"
              @toggle="id => onToggle('back', id)"/>
          </div>
        </div>
        <BottomBar :stats="bottomStats" :pq-on="pqOn" @fire="onFire" />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeMount } from "vue";
import TopBar from "./components/TopBar.vue";
import IntensitySlider from "./components/IntensitySlider.vue";
import PQToggle from "./components/PQToggle.vue";
import FireButton from "./components/FireButton.vue";
import VestSvg from "./components/VestSvg.vue";
import ActivityLog from "./components/ActivityLog.vue";
import BottomBar from "./components/BottomBar.vue";
import { useActuators } from "./composables/useActuators.js";
import { useActivityLog } from "./composables/useActivityLog.js";

import { socket } from "@/socket";

const selectedPattern = ref('21')

const connected  = ref(false)
const pqOn       = ref(false)

const sliders = reactive({ global: 65, upperFront: 90, lowerFront: 65, upperBack: 78, lowerBack: 65 })
const prevGlobal = ref(65)

const zoneSliders = [
  { key: 'upperFront', label: 'Upper Front' },
  { key: 'lowerFront', label: 'Lower Front' },
  { key: 'upperBack',  label: 'Upper Back'  },
  { key: 'lowerBack',  label: 'Lower Back'  },
]

const { frontActuators, backActuators, totalActuators, activeActuators, toggleActuator,
        activeFrontUpper, activeFrontLower, activeBackUpper, activeBackLower } = useActuators()
const { log, addLog } = useActivityLog()

// Global slider shifts all zone sliders by the same delta, stopping at boundaries
function onGlobalSlider(val) {
  const delta = val - prevGlobal.value
  prevGlobal.value = val

  if (delta === 0) return

  // Clamp delta so no zone goes outside [0, 100]
  let clampedDelta = delta
  for (const z of zoneSliders) {
    if (delta > 0) clampedDelta = Math.min(clampedDelta, 100 - sliders[z.key])
    else           clampedDelta = Math.max(clampedDelta, 0   - sliders[z.key])
  }

  if (clampedDelta === 0) return

  for (const z of zoneSliders) {
    sliders[z.key] = sliders[z.key] + clampedDelta
  }

  addLog(`Global → ${val}% (zones ${clampedDelta >= 0 ? '+' : ''}${clampedDelta})`, '')
}

function onPatternChange(p) { addLog(`Pattern → ${p}`, '') }
function onFire() { 
  addLog('🔥 Fire triggered', 'fire')

  if (!pqOn.value) return;
  socket.emit(
    "fire",
    {
      // mode: pqOn.value ? "PQ" : "Default",
      signalIndex: selectedPattern.value,
      upperFront: {
        index: activeFrontUpper.value?.id ?? 17,
        intensity: sliders.upperFront,
      },
      lowerFront: {
        index: activeFrontLower.value?.id ?? 18,
        intensity: sliders.lowerFront,
      },
      upperBack: {
        index: activeBackUpper.value?.id ?? 5,
        intensity: sliders.upperBack,
      },
      lowerBack: {
        index: activeBackLower.value?.id ?? 7,
        intensity: sliders.lowerBack,
      },
    },
    () => {},
  );
}

function onPqChange() {
  addLog(`PQ ${pqOn.value ? 'ON' : 'OFF'}`, 'pq')

  socket.emit(
    "modeChange",
    {
      mode: pqOn.value ? "PQ" : "No PQ",
    },
    () => {},
  );
}

// All zones always active — just radio-toggle within the zone
function onToggle(side, id) {
  const t = toggleActuator(side, id)
  if (t) addLog(`Actuator #${id} ${side} ${t.active ? 'ON' : 'OFF'}`, '')
}

const bottomStats = computed(() => [
  { label: 'Global', value: sliders.global + '%' },
  { label: 'UF',     value: sliders.upperFront + '%' },
  { label: 'LF',     value: sliders.lowerFront + '%' },
  { label: 'UB',     value: sliders.upperBack  + '%' },
  { label: 'LB',     value: sliders.lowerBack  + '%' },
])

onBeforeMount(() => {
  socket.connect();
});

onMounted(() => {
  setTimeout(() => {
    connected.value = true
    addLog('Skinetic v2.4.1 connected', '')
  }, 1200)
})
</script>

<style scoped>
.app-root { display: flex; flex-direction: column; height: 100vh; overflow: hidden; background: var(--bg-page); }
.shell { display: grid; grid-template-columns: 272px 1fr; flex: 1; overflow: hidden; }

/* Sidebar */
.sidebar {
  background: var(--bg-panel); border-right: 1px solid var(--border);
  display: flex; flex-direction: column; overflow-y: auto;
  padding: 20px 18px; gap: 0;
  box-shadow: 1px 0 4px rgba(0,0,0,0.04);
}
.sidebar-section { display: flex; flex-direction: column; gap: 10px; padding: 16px 0; }
.s-label {
  font-family: var(--font-ui); font-size: 11px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-dim);
}
.slider-group { display: flex; flex-direction: column; gap: 16px; }
.divider { height: 1px; background: var(--border); flex-shrink: 0; }

/* Ring */
.ring-wrap { display: flex; justify-content: center; }
.ring { position: relative; width: 76px; height: 76px; }
.ring svg { width: 76px; height: 76px; }
.ring-val {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  font-family: var(--font-mono); font-size: 17px; font-weight: 700; color: var(--cyan); line-height: 1;
}
.ring-val small { font-size: 9px; color: var(--text-dim); font-family: var(--font-ui); margin-top: 1px; }

/* Device card */
.device-card {
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 12px 14px;
  font-family: var(--font-ui); font-size: 12px; line-height: 2;
  box-shadow: var(--shadow-sm);
}
.d-row { display: flex; justify-content: space-between; color: var(--text-sec); }
.d-val { color: var(--text-pri); font-weight: 500; }
.d-val.gold { color: var(--gold); }
.d-val.cyan { color: var(--cyan); }

/* Canvas */
.canvas { display: flex; flex-direction: column; overflow: hidden; background: var(--bg-page); }
.canvas-inner {
  flex: 1; display: flex; align-items: center; justify-content: center;
  padding: 32px 24px; overflow: auto;
}
.vests-row { display: flex; gap: 64px; align-items: flex-start; justify-content: center; }
</style>
