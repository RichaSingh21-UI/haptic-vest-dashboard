<template>
  <div class="vest-panel">
    <div class="vest-panel-title">{{ side === 'front' ? 'Front' : 'Back' }}</div>

    <div class="vest-svg-wrap">
      <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" overflow="visible">

        <!-- ── Vest body ── -->
        <path class="vest-body" d="
          M60,20 L38,45 L30,90 L28,160 L32,240 L60,248 L100,252 L140,248 L168,240
          L172,160 L170,90 L162,45 L140,20 Q130,10 100,8 Q70,10 60,20Z
        "/>

        <!-- Shoulder straps -->
        <path class="vest-strap" d="M60,20 Q55,18 50,22 L38,45 L60,52 L72,30Z"/>
        <path class="vest-strap" d="M140,20 Q145,18 150,22 L162,45 L140,52 L128,30Z"/>

        <!-- Collar -->
        <path v-if="side === 'front'"
          d="M72,30 Q100,14 128,30 L122,48 Q100,36 78,48Z"
          fill="#0e1218" stroke="#252d3a" stroke-width="1"/>
        <path v-else
          d="M72,30 Q100,20 128,30 L122,42 Q100,34 78,42Z"
          fill="#0e1218" stroke="#252d3a" stroke-width="1"/>

        <!-- Back hardware box (back only) -->
        <g v-if="side === 'back'">
          <rect x="78" y="18" width="44" height="30" rx="4"
                fill="#0e1218" stroke="#2e3d52" stroke-width="1.5"/>
          <rect x="83" y="23" width="34" height="14" rx="2"
                fill="#111820" stroke="#1c2535" stroke-width="1"/>
          <rect x="86" y="26" width="6" height="6" rx="1" fill="#1a2535" stroke="#2e3d52" stroke-width="0.8"/>
          <rect x="97" y="26" width="6" height="6" rx="1" fill="#1a2535" stroke="#2e3d52" stroke-width="0.8"/>
          <rect x="108" y="26" width="6" height="6" rx="1" fill="#1a2535" stroke="#2e3d52" stroke-width="0.8"/>
        </g>

        <!-- Front chest detail -->
        <rect v-if="side === 'front'" x="82" y="56" width="36" height="6" rx="3"
              fill="#111418" stroke="#252d3a" stroke-width="1"/>

        <!-- Center seam -->
        <line class="vest-seam" x1="100" y1="52" x2="100" y2="248"/>
        <!-- Zone seam -->
        <path class="vest-seam" d="M36,135 Q100,130 164,135"/>
        <!-- Bottom clasp -->
        <rect x="88" y="244" width="24" height="6" rx="3" fill="#111418" stroke="#252d3a" stroke-width="1"/>

        <!-- Zone watermarks -->
        <text class="zone-wm" x="100" y="102" text-anchor="middle"
              :fill="side === 'front' ? 'rgba(232,160,32,0.12)' : 'rgba(53,200,224,0.12)'">
          UPPER
        </text>
        <text class="zone-wm" x="100" y="198" text-anchor="middle"
              :fill="side === 'front' ? 'rgba(192,96,16,0.12)' : 'rgba(26,128,144,0.12)'">
          LOWER
        </text>

        <!-- Actuators -->
        <g
          v-for="act in actuators"
          :key="act.id + act.zone"
          :class="['actuator', act.active ? 'active' : 'idle', act.zone, pqOn && act.active ? 'zone-on' : '']"
          @click="$emit('toggle', act.id)"
        >
          <rect :x="act.x - 8" :y="act.y - 8" width="16" height="16" rx="3"/>
          <text class="act-label" :x="act.x" :y="act.y + 3" text-anchor="middle">{{ act.id }}</text>
        </g>

      </svg>
    </div>

    <!-- Legend -->
    <div class="zone-legend">
      <div v-for="item in legend" :key="item.label" class="legend-item">
        <div class="legend-dot" :style="`background:${item.color}`"></div>
        {{ item.label }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  side:      { type: String,  required: true },   // 'front' | 'back'
  actuators: { type: Array,   required: true },
  pqOn:      { type: Boolean, default: false },
})
defineEmits(['toggle'])

const legend = computed(() =>
  props.side === 'front'
    ? [
        { label: 'Upper Front', color: '#e8a020' },
        { label: 'Lower Front', color: '#c06010' },
      ]
    : [
        { label: 'Upper Back', color: '#35c8e0' },
        { label: 'Lower Back', color: '#1a8090' },
      ]
)
</script>

<style scoped>
.vest-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  max-width: 420px;
}
.vest-panel-title {
  font-family: var(--font-label);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-dim);
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
  width: 100%;
  text-align: center;
}
.vest-svg-wrap {
  width: 260px;
}
.vest-svg-wrap svg {
  width: 100%;
  height: auto;
  filter: drop-shadow(0 8px 32px rgba(0,0,0,0.6));
}

/* Vest shapes */
.vest-body    { fill: #1a2030; stroke: #2e3d52; stroke-width: 1.5; }
.vest-strap   { fill: #141820; stroke: #252d3a; stroke-width: 1; }
.vest-seam    { fill: none; stroke: #2e3d52; stroke-width: 0.8; stroke-dasharray: 4 3; }

/* Zone watermarks */
.zone-wm {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 3px;
  pointer-events: none;
  user-select: none;
}

/* Actuators */
.actuator { cursor: pointer; }
.actuator rect { transition: fill .2s, filter .2s, stroke .2s; }

.actuator.idle rect   { fill: #1c2535; stroke: #2e3d52; stroke-width: 1.5; }
.actuator.active rect { fill: var(--gold); stroke: #b07010; filter: drop-shadow(0 0 5px var(--gold-glow)); }

/* Zone-tinted active states */
.actuator.zone-upper-front.zone-on rect { fill: var(--gold); filter: drop-shadow(0 0 6px var(--gold-glow)); }
.actuator.zone-lower-front.zone-on rect { fill: #c06010;     filter: drop-shadow(0 0 6px rgba(192,96,16,.5)); }
.actuator.zone-upper-back.zone-on  rect { fill: var(--cyan); filter: drop-shadow(0 0 6px var(--cyan-glow)); }
.actuator.zone-lower-back.zone-on  rect { fill: #1a8090;     filter: drop-shadow(0 0 6px rgba(26,128,144,.5)); }
.actuator:hover rect { stroke: var(--gold); filter: drop-shadow(0 0 4px var(--gold-glow)); }

.act-label {
  fill: rgba(180,200,220,0.5);
  font-family: var(--font-mono);
  font-size: 7px;
  pointer-events: none;
  user-select: none;
}

/* Legend */
.zone-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-label);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-sec);
}
.legend-dot { width: 9px; height: 9px; border-radius: 2px; }
</style>
