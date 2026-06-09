<template>
  <div class="vest-panel">
    <div class="vest-title">{{ side === 'front' ? 'Front' : 'Back' }}</div>
    <div class="vest-wrap">
      <svg viewBox="0 0 240 330" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient :id="`vbg-${side}`" x1="0%" y1="0%" x2="60%" y2="100%">
            <stop offset="0%"   stop-color="#2e3a4e"/>
            <stop offset="100%" stop-color="#1a2436"/>
          </linearGradient>
        </defs>

        <!-- ═══ VEST BODY ═══
             Wide shoulders, narrow neck, slight waist taper, flared hem
             Matches the Skinetic vest silhouette from the reference
        ═══════════════════ -->
        <path :fill="`url(#vbg-${side})`" stroke="#3d4f66" stroke-width="1.5"
          stroke-linejoin="round" d="
          M 82,26
          C 74,20  58,22  46,32
          L 26,60  C 20,72  18,86  18,100
          L 16,198 C 16,214  18,228  22,240
          L 28,292 C 30,302  38,308  48,310
          L 120,314 L 192,310
          C 202,308  210,302  212,292
          L 218,240 C 222,228  224,214  224,198
          L 222,100 C 222,86  220,72  214,60
          L 194,32 C 182,22  166,20  158,26
          C 148,10  136,4  120,4
          C 104,4   92,10   82,26 Z
        "/>

        <!-- Shoulder wings -->
        <path fill="#243040" stroke="#374d62" stroke-width="1"
          d="M 46,32 C 34,40 24,56 20,70 L 38,76 C 42,64 52,50 66,44 Z"/>
        <path fill="#243040" stroke="#374d62" stroke-width="1"
          d="M 194,32 C 206,40 216,56 220,70 L 202,76 C 198,64 188,50 174,44 Z"/>

        <!-- Side body panels -->
        <path fill="#1e2c3c" stroke="#2e3d50" stroke-width="0.8" opacity="0.7"
          d="M 18,140 L 18,226 C 24,230 32,228 34,224 L 34,136 Z"/>
        <path fill="#1e2c3c" stroke="#2e3d50" stroke-width="0.8" opacity="0.7"
          d="M 222,140 L 222,226 C 216,230 208,228 206,224 L 206,136 Z"/>

        <!-- ── FRONT: collar + chest bar ── -->
        <g v-if="side==='front'">
          <path fill="#141e2a" stroke="#2e3d50" stroke-width="1"
            d="M 82,26 C 92,14 108,8 120,8 C 132,8 148,14 158,26
               L 148,44 C 140,32 132,28 120,28 C 108,28 100,32 92,44 Z"/>
          <rect x="90" y="60" width="60" height="10" rx="5"
                fill="#1a2636" stroke="#2e3d50" stroke-width="1"/>
        </g>

        <!-- ── BACK: collar + hardware box ── -->
        <g v-if="side==='back'">
          <path fill="#141e2a" stroke="#2e3d50" stroke-width="1"
            d="M 82,26 C 92,16 108,10 120,10 C 132,10 148,16 158,26
               L 150,42 C 142,32 132,28 120,28 C 108,28 98,32 90,42 Z"/>
          <!-- Hardware module -->
          <rect x="86" y="14" width="68" height="46" rx="7"
                fill="#111e2c" stroke="#2e4060" stroke-width="1.5"/>
          <rect x="92" y="20" width="56" height="26" rx="4"
                fill="#0e1824" stroke="#1c2e44" stroke-width="1"/>
          <rect x="96"  y="25" width="12" height="12" rx="3" fill="#162030" stroke="#2a3d52" stroke-width="1"/>
          <rect x="114" y="25" width="12" height="12" rx="3" fill="#162030" stroke="#2a3d52" stroke-width="1"/>
          <rect x="132" y="25" width="12" height="12" rx="3" fill="#162030" stroke="#2a3d52" stroke-width="1"/>
          <circle cx="105" cy="51" r="3" fill="#0e1a28" stroke="#1e3048" stroke-width="1"/>
          <circle cx="120" cy="51" r="3" fill="#0e1a28" stroke="#1e3048" stroke-width="1"/>
          <circle cx="135" cy="51" r="3" fill="#0e1a28" stroke="#1e3048" stroke-width="1"/>
        </g>

        <!-- Bottom buckle -->
        <rect x="102" y="300" width="36" height="12" rx="6"
              fill="#1a2636" stroke="#2e3d50" stroke-width="1"/>
        <rect x="110" y="304" width="20" height="4" rx="2" fill="#243040"/>

        <!-- Panel seams -->
        <path fill="none" stroke="#2a3c52" stroke-width="0.8" stroke-dasharray="6,4"
          d="M 22,172 C 68,167 172,167 218,172"/>
        <path fill="none" stroke="#2a3c52" stroke-width="0.8" stroke-dasharray="6,4"
          d="M 22,218 C 68,214 172,214 218,218"/>
        <line fill="none" stroke="#2a3c52" stroke-width="0.7" stroke-dasharray="5,5"
          x1="120" y1="72" x2="120" y2="308"/>
        <path fill="none" stroke="#243040" stroke-width="0.6" stroke-dasharray="3,6"
          d="M 28,106 C 68,102 172,102 212,106"/>

        <!-- Zone divider -->
        <path fill="none" stroke="#3a5068" stroke-width="1" stroke-dasharray="5,5" opacity="0.6"
          d="M 20,192 C 68,187 172,187 220,192"/>

        <!-- Zone watermarks -->
        <text x="120" y="136" text-anchor="middle"
          font-family="'Barlow Condensed',sans-serif" font-size="28" font-weight="800"
          letter-spacing="6" pointer-events="none" user-select="none"
          :fill="side==='front' ? 'rgba(255,200,80,0.07)' : 'rgba(100,220,240,0.07)'">UPPER</text>
        <text x="120" y="254" text-anchor="middle"
          font-family="'Barlow Condensed',sans-serif" font-size="28" font-weight="800"
          letter-spacing="6" pointer-events="none" user-select="none"
          :fill="side==='front' ? 'rgba(255,160,40,0.07)' : 'rgba(40,180,200,0.07)'">LOWER</text>

        <!-- ═══ ACTUATORS ═══ -->
        <g v-for="act in actuators" :key="`${side}-${act.id}-${act.zone}`">

          <!-- Non-active zone: dimmed, no interaction -->
          <g v-if="isDisabled(act)" style="cursor:not-allowed">
            <rect :x="act.x-10" :y="act.y-10" width="20" height="20" rx="3"
              fill="#1c2a3a" stroke="#263545" stroke-width="1"
              stroke-dasharray="3,3" opacity="0.55"/>
            <text :x="act.x" :y="act.y+4" text-anchor="middle"
              font-family="'Share Tech Mono',monospace" font-size="8"
              fill="rgba(120,150,170,0.4)" pointer-events="none">{{ act.id }}</text>
          </g>

          <!-- Active zone: fully clickable -->
          <g v-else @click="$emit('toggle', act.id)" style="cursor:pointer">
            <!-- Glow ring when ON -->
            <rect v-if="act.active"
              :x="act.x-13" :y="act.y-13" width="26" height="26" rx="5"
              :fill="glowFill(act)" opacity="0.3"/>
            <!-- Main pad -->
            <rect :x="act.x-10" :y="act.y-10" width="20" height="20" rx="3"
              :fill="act.active ? padFill(act) : '#263545'"
              :stroke="act.active ? padStroke(act) : '#344558'"
              stroke-width="1.5"/>
            <!-- Index label -->
            <text :x="act.x" :y="act.y+4" text-anchor="middle"
              font-family="'Share Tech Mono',monospace" font-size="8" font-weight="600"
              :fill="act.active ? '#fff' : 'rgba(160,185,210,0.6)'"
              pointer-events="none">{{ act.id }}</text>
          </g>

        </g>
      </svg>
    </div>

    <!-- Legend -->
    <div class="vest-legend">
      <div v-for="leg in legend" :key="leg.label" class="leg-item">
        <div class="leg-dot" :style="`background:${leg.active ? leg.color : '#d1d5db'}`"/>
        <span :style="`color:${leg.active ? '#374151' : '#9ca3af'}`">{{ leg.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  side:       { type: String,  required: true },
  actuators:  { type: Array,   required: true },
  activeZone: { type: String,  default: '' },
  pqOn:       { type: Boolean, default: false },
})
defineEmits(['toggle'])

function zoneKey(act) {
  return props.side === 'front'
    ? (act.zone === 'upper' ? 'upperFront' : 'lowerFront')
    : (act.zone === 'upper' ? 'upperBack'  : 'lowerBack')
}
function isDisabled(act) { return zoneKey(act) !== props.activeZone }

function padFill(act) {
  if (props.side === 'front') return act.zone === 'upper' ? '#d4820a' : '#b45309'
  return act.zone === 'upper' ? '#0891b2' : '#0e7490'
}
function padStroke(act) {
  if (props.side === 'front') return act.zone === 'upper' ? '#a16207' : '#92400e'
  return act.zone === 'upper' ? '#0e7490' : '#155e75'
}
function glowFill(act) {
  if (props.side === 'front') return act.zone === 'upper' ? '#fbbf24' : '#f97316'
  return act.zone === 'upper' ? '#22d3ee' : '#06b6d4'
}

const legend = computed(() =>
  props.side === 'front'
    ? [
        { label: 'Upper Front', color: '#d4820a', active: props.activeZone === 'upperFront' },
        { label: 'Lower Front', color: '#b45309', active: props.activeZone === 'lowerFront' },
      ]
    : [
        { label: 'Upper Back',  color: '#0891b2', active: props.activeZone === 'upperBack' },
        { label: 'Lower Back',  color: '#0e7490', active: props.activeZone === 'lowerBack' },
      ]
)
</script>

<style scoped>
.vest-panel { display: flex; flex-direction: column; align-items: center; }
.vest-title {
  font-family: var(--font-label); font-size: 12px; font-weight: 700;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-dim);
  margin-bottom: 12px; padding-bottom: 8px;
  border-bottom: 1px solid var(--border); width: 100%; text-align: center;
}
.vest-wrap { width: 240px; }
.vest-wrap svg {
  width: 100%; height: auto; overflow: visible;
  filter: drop-shadow(0 6px 24px rgba(0,0,0,0.18));
}
.vest-legend { display: flex; gap: 16px; margin-top: 14px; flex-wrap: wrap; justify-content: center; }
.leg-item { display: flex; align-items: center; gap: 6px; font-family: var(--font-ui); font-size: 11px; font-weight: 500; }
.leg-dot  { width: 10px; height: 10px; border-radius: 2px; }
</style>
