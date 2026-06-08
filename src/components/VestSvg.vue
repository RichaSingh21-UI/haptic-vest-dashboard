<template>
  <div class="vest-panel">
    <div class="vest-panel-title">{{ side === 'front' ? 'Front' : 'Back' }}</div>
    <div class="vest-svg-wrap">
      <svg viewBox="0 0 204 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="vestGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stop-color="#1e2535"/>
            <stop offset="100%" stop-color="#151c28"/>
          </linearGradient>
          <filter id="vestShadow">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.5"/>
          </filter>
        </defs>

        <!-- ═══ VEST SILHOUETTE ═══ -->
        <!-- Main body -->
        <path class="vest-body" filter="url(#vestShadow)" d="
          M68,28 C62,24 52,26 44,34 L30,58 C26,66 24,76 24,86
          L22,170 C22,182 24,194 28,204 L34,252 C36,260 42,266 50,268
          L102,272 L154,268 C162,266 168,260 170,252 L176,204
          C180,194 182,182 182,170 L180,86 C180,76 178,66 174,58
          L160,34 C152,26 142,24 136,28
          C128,14 114,8 102,8 C90,8 76,14 68,28Z
        "/>

        <!-- Shoulder pad left -->
        <path class="vest-shoulder" d="M44,34 C36,38 30,48 28,58 L44,62 C48,52 54,44 62,40Z"/>
        <!-- Shoulder pad right -->
        <path class="vest-shoulder" d="M160,34 C168,38 174,48 176,58 L160,62 C156,52 150,44 142,40Z"/>

        <!-- Collar cutout front -->
        <path v-if="side==='front'" class="vest-collar"
          d="M68,28 C76,20 88,14 102,14 C116,14 128,20 136,28 L128,44 C122,36 114,32 102,32 C90,32 82,36 76,44Z"/>
        <!-- Collar back - narrower -->
        <path v-else class="vest-collar"
          d="M68,28 C76,22 88,16 102,16 C116,16 128,22 136,28 L130,40 C124,34 114,30 102,30 C90,30 80,34 74,40Z"/>

        <!-- ── Back hardware box ── -->
        <g v-if="side==='back'">
          <rect x="76" y="16" width="52" height="36" rx="5" class="vest-hardware"/>
          <rect x="81" y="21" width="42" height="18" rx="3" class="vest-hardware-inner"/>
          <rect x="84" y="24" width="8" height="8" rx="2" class="vest-btn"/>
          <rect x="98" y="24" width="8" height="8" rx="2" class="vest-btn"/>
          <rect x="112" y="24" width="8" height="8" rx="2" class="vest-btn"/>
          <circle cx="84" cy="46" r="2" fill="#2e3d52"/>
          <circle cx="102" cy="46" r="2" fill="#2e3d52"/>
          <circle cx="120" cy="46" r="2" fill="#2e3d52"/>
        </g>

        <!-- Chest plate (front only) -->
        <g v-if="side==='front'">
          <rect x="80" y="52" width="44" height="8" rx="4" class="vest-plate"/>
          <rect x="88" y="56" width="28" height="2" rx="1" fill="#2e3d52" opacity="0.6"/>
        </g>

        <!-- Buckle straps -->
        <rect x="86" y="258" width="32" height="10" rx="5" class="vest-buckle"/>
        <rect x="92" y="261" width="20" height="4" rx="2" fill="#1a2535"/>

        <!-- Side panels left -->
        <path class="vest-side" d="M22,120 L22,200 C22,200 28,204 34,202 L34,118Z"/>
        <!-- Side panels right -->
        <path class="vest-side" d="M182,120 L182,200 C182,200 176,204 170,202 L170,118Z"/>

        <!-- Horizontal seams -->
        <path class="vest-seam" d="M28,138 C60,134 144,134 176,138"/>
        <path class="vest-seam" d="M30,180 C62,177 142,177 174,180"/>

        <!-- Vertical center seam -->
        <line class="vest-seam" x1="102" y1="52" x2="102" y2="268"/>

        <!-- Stitching details -->
        <path class="vest-stitch" d="M36,90 C60,88 144,88 168,90"/>
        <path class="vest-stitch" d="M24,155 C56,152 148,152 180,155"/>

        <!-- Zone division line with label -->
        <path class="zone-line" d="M26,165 Q102,160 178,165"/>

        <!-- Zone watermark labels -->
        <text class="zone-wm" x="102" y="112" text-anchor="middle"
          :fill="side==='front' ? 'rgba(232,160,32,0.1)' : 'rgba(53,200,224,0.1)'">UPPER</text>
        <text class="zone-wm" x="102" y="215" text-anchor="middle"
          :fill="side==='front' ? 'rgba(192,96,16,0.1)' : 'rgba(26,128,144,0.1)'">LOWER</text>

        <!-- ═══ ACTUATORS ═══ -->
        <g v-for="act in actuators" :key="`${side}-${act.id}-${act.zone}`">
          <!-- Disabled overlay zone -->
          <g v-if="isActuatorDisabled(act)"
             class="actuator actuator-disabled"
             :title="`Actuator ${act.id} (${act.zone} — disabled)`">
            <rect :x="act.x-9" :y="act.y-9" width="18" height="18" rx="3" class="act-rect-disabled"/>
            <text class="act-label-disabled" :x="act.x" :y="act.y+3.5" text-anchor="middle">{{ act.id }}</text>
          </g>
          <!-- Active / clickable actuator -->
          <g v-else
             :class="['actuator', act.active ? 'active' : 'idle']"
             @click="$emit('toggle', act.id)"
             :title="`Actuator ${act.id}`">
            <rect :x="act.x-9" :y="act.y-9" width="18" height="18" rx="3"
              :class="['act-rect', act.zone, act.active ? 'on' : 'off']"/>
            <text class="act-label" :x="act.x" :y="act.y+3.5" text-anchor="middle">{{ act.id }}</text>
          </g>
        </g>

      </svg>
    </div>

    <!-- Legend -->
    <div class="zone-legend">
      <div v-for="item in legend" :key="item.label" class="legend-item">
        <div class="legend-dot" :style="`background:${item.color};opacity:${item.active ? 1 : 0.3}`"></div>
        <span :style="item.active ? '' : 'opacity:0.4'">{{ item.label }}</span>
        <span v-if="!item.active" class="legend-locked">🔒</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  side:       { type: String,  required: true },
  actuators:  { type: Array,   required: true },
  pqOn:       { type: Boolean, default: false },
  activeZone: { type: String,  default: 'upperFront' },
})
defineEmits(['toggle'])

// Which zone key maps to this side + zone
function zoneKey(act) {
  if (props.side === 'front') return act.zone === 'upper' ? 'upperFront' : 'lowerFront'
  return act.zone === 'upper' ? 'upperBack' : 'lowerBack'
}

// Actuator is disabled if its zone is not the currently selected activeZone
function isActuatorDisabled(act) {
  return zoneKey(act) !== props.activeZone
}

const legend = computed(() =>
  props.side === 'front'
    ? [
        { label: 'Upper Front', color: '#e8a020', active: props.activeZone === 'upperFront' },
        { label: 'Lower Front', color: '#c06010', active: props.activeZone === 'lowerFront' },
      ]
    : [
        { label: 'Upper Back',  color: '#35c8e0', active: props.activeZone === 'upperBack'  },
        { label: 'Lower Back',  color: '#1a8090', active: props.activeZone === 'lowerBack'  },
      ]
)
</script>

<style scoped>
.vest-panel { display:flex; flex-direction:column; align-items:center; }
.vest-panel-title {
  font-family:var(--font-label); font-size:11px; font-weight:700;
  letter-spacing:0.2em; text-transform:uppercase; color:var(--text-dim);
  margin-bottom:14px; padding-bottom:8px; border-bottom:1px solid var(--border);
  width:100%; text-align:center;
}
.vest-svg-wrap { width:220px; }
.vest-svg-wrap svg { width:100%; height:auto; overflow:visible; }

/* Vest body parts */
.vest-body     { fill:url(#vestGrad); stroke:#2e3d52; stroke-width:1.5; }
.vest-shoulder { fill:#141c28; stroke:#252d3a; stroke-width:1; }
.vest-collar   { fill:#0c1018; stroke:#252d3a; stroke-width:1; }
.vest-hardware { fill:#0e1420; stroke:#2e3d52; stroke-width:1.2; }
.vest-hardware-inner { fill:#111a28; stroke:#1c2535; stroke-width:1; }
.vest-btn      { fill:#1a2535; stroke:#2e3d52; stroke-width:0.8; }
.vest-plate    { fill:#111820; stroke:#252d3a; stroke-width:1; }
.vest-buckle   { fill:#111418; stroke:#252d3a; stroke-width:1; }
.vest-side     { fill:#131820; stroke:#252d3a; stroke-width:1; opacity:0.7; }
.vest-seam     { fill:none; stroke:#2a3545; stroke-width:0.8; stroke-dasharray:5 3; }
.vest-stitch   { fill:none; stroke:#1e2c3c; stroke-width:0.5; stroke-dasharray:2 4; }
.zone-line     { fill:none; stroke:#2e3d52; stroke-width:0.6; stroke-dasharray:3 5; opacity:0.6; }
.zone-wm       { font-family:'Barlow Condensed',sans-serif; font-size:26px; font-weight:800; letter-spacing:4px; pointer-events:none; user-select:none; }

/* Actuator - active zone */
.actuator { cursor:pointer; }
.act-rect  { stroke-width:1.5; transition:fill .2s, filter .2s, stroke .2s; }

/* OFF state */
.act-rect.off        { fill:#1c2535; stroke:#2e3d52; }

/* ON state by zone */
.act-rect.upper.on   { fill:var(--gold);  stroke:#a07010; filter:drop-shadow(0 0 5px var(--gold-glow)); }
.act-rect.lower.on   { fill:#c06010;      stroke:#904808; filter:drop-shadow(0 0 5px rgba(192,96,16,.5)); }

/* Back zone colors */
.vest-panel:has(+ .vest-panel) .act-rect.upper.on { fill:var(--cyan); stroke:#207888; }

.actuator:hover .act-rect { stroke:var(--gold); filter:drop-shadow(0 0 4px var(--gold-glow)); }

.act-label {
  fill:rgba(200,215,235,0.6); font-family:var(--font-mono); font-size:7.5px;
  pointer-events:none; user-select:none; font-weight:600;
}

/* Disabled actuator */
.actuator-disabled { cursor:not-allowed; }
.act-rect-disabled { fill:#111620; stroke:#1c2535; stroke-width:1; opacity:0.4; stroke-dasharray:3 2; }
.act-label-disabled { fill:rgba(100,115,130,0.35); font-family:var(--font-mono); font-size:7.5px; pointer-events:none; user-select:none; }

/* Legend */
.zone-legend { display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:16px; }
.legend-item { display:flex; align-items:center; gap:5px; font-family:var(--font-label); font-size:10px; font-weight:600; letter-spacing:0.1em; text-transform:uppercase; color:var(--text-sec); }
.legend-dot  { width:9px; height:9px; border-radius:2px; transition:opacity .3s; }
.legend-locked { font-size:8px; opacity:0.5; }
</style>
