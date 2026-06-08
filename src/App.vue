<template>
  <div class="app-root">
    <!-- Change #4: Dropdown in TopBar -->
    <TopBar
      :connected="connected"
      @pattern-change="onPatternChange"
      @zone-change="onZoneChange"
    />

    <div class="shell">
      <!-- ── SIDEBAR ── -->
      <aside class="sidebar">

        <!-- Global intensity ring -->
        <section>
          <p class="section-label">Global Intensity</p>
          <div class="ring-wrap">
            <div class="intensity-ring">
              <svg viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="32" fill="none" stroke="#1c2535" stroke-width="6"/>
                <circle cx="40" cy="40" r="32" fill="none" stroke="#35c8e0"
                  stroke-width="6" stroke-linecap="round"
                  :stroke-dasharray="`${(sliders.global/100)*201.06} 201.06`"
                  style="transition:stroke-dasharray .25s"/>
              </svg>
              <div class="ring-val">{{ sliders.global }}<small>global</small></div>
            </div>
          </div>
          <!-- Change #3: Global slider updates all others -->
          <IntensitySlider label="Global Intensity" :is-global="true"
            v-model="sliders.global" @update:model-value="onGlobalSlider"/>
        </section>

        <div class="divider"/>

        <!-- Zone sliders — Change #2 & #3: only active zone is enabled -->
        <section>
          <p class="section-label">Zone Intensity</p>
          <div class="slider-group">
            <IntensitySlider
              v-for="zone in zoneSliders" :key="zone.key"
              :label="zone.label"
              :disabled="activeZone !== zone.key"
              v-model="sliders[zone.key]"
              @update:model-value="addLog(`SLIDER ${zone.key.toUpperCase()} → ${sliders[zone.key]}`, '')"
            />
          </div>
          <p class="zone-hint">Only the selected zone (Active Zone dropdown) is editable</p>
        </section>

        <div class="divider"/>

        <section>
          <p class="section-label">Processing Quality</p>
          <PQToggle v-model="pqOn" @update:model-value="addLog(`PQ MODE ${pqOn ? 'ENABLED' : 'DISABLED'}`, 'pq')"/>
        </section>

        <section>
          <p class="section-label">Trigger</p>
          <FireButton @fire="onFire"/>
        </section>

        <section>
          <p class="section-label">Device Info</p>
          <div class="device-info">
            <div class="di-row"><span>LAYOUT</span>    <span class="di-val">SKINETIC</span></div>
            <div class="di-row"><span>ACTUATORS</span> <span class="di-val">{{ totalActuators }}</span></div>
            <div class="di-row"><span>ACTIVE</span>    <span class="di-val" style="color:var(--gold)">{{ activeActuators }}</span></div>
            <div class="di-row"><span>PQ</span>        <span class="di-val" :style="pqOn?'color:var(--gold)':''">{{ pqOn ? 'ON':'OFF' }}</span></div>
            <div class="di-row"><span>ZONE</span>      <span class="di-val" style="color:var(--cyan)">{{ activeZone }}</span></div>
          </div>
        </section>

        <section>
          <p class="section-label">Activity Log</p>
          <ActivityLog :log="log"/>
        </section>

      </aside>

      <!-- ── MAIN CANVAS ── -->
      <main class="canvas">
        <div class="canvas-inner">
          <div class="vests-row">
            <VestSvg side="front" :actuators="frontActuators" :pq-on="pqOn"
              :active-zone="activeZone"
              @toggle="id => onToggle('front', id)"/>
            <VestSvg side="back" :actuators="backActuators" :pq-on="pqOn"
              :active-zone="activeZone"
              @toggle="id => onToggle('back', id)"/>
          </div>
        </div>
        <BottomBar :stats="bottomStats" :pq-on="pqOn" @fire="onFire"/>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import TopBar          from './components/TopBar.vue'
import IntensitySlider from './components/IntensitySlider.vue'
import PQToggle        from './components/PQToggle.vue'
import FireButton      from './components/FireButton.vue'
import VestSvg         from './components/VestSvg.vue'
import ActivityLog     from './components/ActivityLog.vue'
import BottomBar       from './components/BottomBar.vue'
import { useActuators }   from './composables/useActuators.js'
import { useActivityLog } from './composables/useActivityLog.js'

const connected = ref(false)
const pqOn      = ref(false)
// Change #2: tracks which zone is active/clickable
const activeZone = ref('upperFront')

// Change #3: global slider syncs all zone sliders
const sliders = reactive({ global: 50, upperFront: 50, lowerFront: 50, upperBack: 50, lowerBack: 50 })
const zoneSliders = [
  { key: 'upperFront', label: 'Upper Front' },
  { key: 'lowerFront', label: 'Lower Front' },
  { key: 'upperBack',  label: 'Upper Back'  },
  { key: 'lowerBack',  label: 'Lower Back'  },
]

const { frontActuators, backActuators, totalActuators, activeActuators, toggleActuator } = useActuators()
const { log, addLog } = useActivityLog()

// Change #3: when global changes, all zone sliders follow
function onGlobalSlider(val) {
  sliders.upperFront = val
  sliders.lowerFront = val
  sliders.upperBack  = val
  sliders.lowerBack  = val
  addLog(`GLOBAL → ${val} (all zones synced)`, '')
}

// Change #4: zone dropdown changes active zone
function onZoneChange(zone) {
  activeZone.value = zone
  addLog(`ACTIVE ZONE → ${zone}`, 'pq')
}

function onPatternChange(p) { addLog(`PATTERN → ${p.toUpperCase()}`, '') }

function onFire() { addLog('🔥 FIRE TRIGGERED', 'fire') }

function onToggle(side, id) {
  // Only allow toggling if the actuator belongs to the active zone
  const list = side === 'front' ? frontActuators : backActuators
  const act  = list.find(a => a.id === id)
  if (!act) return
  const zoneKey = side === 'front'
    ? (act.zone === 'upper' ? 'upperFront' : 'lowerFront')
    : (act.zone === 'upper' ? 'upperBack'  : 'lowerBack')
  if (zoneKey !== activeZone.value) return  // guard: shouldn't reach here due to UI
  const toggled = toggleActuator(side, id)
  if (toggled) addLog(`ACT #${id} ${side.toUpperCase()} ${toggled.active ? 'ON' : 'OFF'}`, '')
}

const bottomStats = computed(() => [
  { label: 'GLOBAL', value: sliders.global },
  { label: 'UF',     value: sliders.upperFront },
  { label: 'LF',     value: sliders.lowerFront },
  { label: 'UB',     value: sliders.upperBack  },
  { label: 'LB',     value: sliders.lowerBack  },
])

onMounted(() => {
  setTimeout(() => { connected.value = true; addLog('DEVICE CONNECTED — SKINETIC v2.4.1', '') }, 1200)
})
</script>

<style scoped>
.app-root { display:flex; flex-direction:column; height:100vh; overflow:hidden; }
.shell { display:grid; grid-template-columns:265px 1fr; flex:1; overflow:hidden; }

/* Sidebar */
.sidebar { background:var(--bg-panel); border-right:1px solid var(--border); display:flex; flex-direction:column; overflow-y:auto; padding:18px 16px; gap:18px; }
.section-label { font-family:var(--font-label); font-size:10px; font-weight:700; letter-spacing:0.18em; text-transform:uppercase; color:var(--text-dim); margin-bottom:10px; }
.slider-group { display:flex; flex-direction:column; gap:14px; }
.zone-hint { font-family:var(--font-mono); font-size:9px; color:var(--text-dim); margin-top:8px; line-height:1.5; }
.divider { height:1px; background:linear-gradient(to right,transparent,var(--border),transparent); flex-shrink:0; }

/* Global ring */
.ring-wrap { display:flex; justify-content:center; margin-bottom:14px; }
.intensity-ring { position:relative; width:80px; height:80px; }
.intensity-ring svg { width:80px; height:80px; transform:rotate(-90deg); }
.ring-val { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; font-family:var(--font-mono); font-size:18px; font-weight:700; color:var(--cyan); line-height:1; }
.ring-val small { font-size:8px; color:var(--text-dim); letter-spacing:0.1em; font-family:var(--font-label); text-transform:uppercase; margin-top:2px; }

/* Device info */
.device-info { background:var(--bg-card); border:1px solid var(--border); border-radius:var(--radius); padding:12px 14px; font-family:var(--font-mono); font-size:10px; color:var(--text-sec); line-height:1.9; }
.di-row { display:flex; justify-content:space-between; }
.di-val { color:var(--text-pri); }

/* Canvas */
.canvas { display:flex; flex-direction:column; overflow:hidden; background:var(--bg-deep); position:relative; }
.canvas::before { content:''; position:absolute; inset:0; background-image:linear-gradient(rgba(37,45,58,.28) 1px,transparent 1px),linear-gradient(90deg,rgba(37,45,58,.28) 1px,transparent 1px); background-size:32px 32px; pointer-events:none; }
.canvas-inner { flex:1; display:flex; align-items:center; justify-content:center; position:relative; padding:28px 24px; overflow:auto; }
.vests-row { display:flex; gap:48px; align-items:flex-start; justify-content:center; }
</style>
