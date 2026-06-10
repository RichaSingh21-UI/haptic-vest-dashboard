<template>
  <div class="vest-panel">
    <div class="vest-title">{{ side === 'front' ? 'Front' : 'Back' }}</div>
    <div class="vest-wrap">
      <svg viewBox="0 0 240 330" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient :id="`vg-${side}`" x1="0%" y1="0%" x2="60%" y2="100%">
            <stop offset="0%"   stop-color="#2a3648"/>
            <stop offset="100%" stop-color="#161e2c"/>
          </linearGradient>
        </defs>

        <!-- ══ VEST SILHOUETTE ══ -->
        <path :fill="`url(#vg-${side})`" stroke="#38495e" stroke-width="1.5" stroke-linejoin="round" d="
          M 80,28  C 72,20 56,22 44,34
          L 24,64  C 18,76 16,90  16,104
          L 14,200 C 14,216 16,230 20,242
          L 28,294 C 30,304 38,310 48,312
          L 120,316 L 192,312
          C 202,310 210,304 212,294
          L 220,242 C 224,230 226,216 226,200
          L 224,104 C 224,90  222,76  216,64
          L 196,34  C 184,22 168,20 160,28
          C 150,10 136,4  120,4
          C 104,4  90,10  80,28 Z
        "/>

        <!-- Shoulder wings -->
        <path fill="#1e2c3e" stroke="#2e3f54" stroke-width="1"
          d="M 44,34 C 32,42 22,58 18,74 L 36,80 C 40,66 50,52 64,46 Z"/>
        <path fill="#1e2c3e" stroke="#2e3f54" stroke-width="1"
          d="M 196,34 C 208,42 218,58 222,74 L 204,80 C 200,66 190,52 176,46 Z"/>

        <!-- Side panels -->
        <path fill="#18253a" stroke="#253447" stroke-width="0.8" opacity="0.6"
          d="M 16,150 L 16,230 C 22,234 30,232 32,228 L 32,146 Z"/>
        <path fill="#18253a" stroke="#253447" stroke-width="0.8" opacity="0.6"
          d="M 224,150 L 224,230 C 218,234 210,232 208,228 L 208,146 Z"/>

        <!-- FRONT: collar + chest bar -->
        <g v-if="side==='front'">
          <path fill="#111b28" stroke="#263a4e" stroke-width="1"
            d="M 80,28 C 90,14 106,8 120,8 C 134,8 150,14 160,28
               L 150,46 C 142,34 132,30 120,30 C 108,30 98,34 90,46 Z"/>
          <rect x="88" y="64" width="64" height="10" rx="5"
                fill="#1a2840" stroke="#2a3a50" stroke-width="1"/>
        </g>

        <!-- BACK: collar + hardware box -->
        <g v-if="side==='back'">
          <path fill="#111b28" stroke="#263a4e" stroke-width="1"
            d="M 80,28 C 90,16 106,10 120,10 C 134,10 150,16 160,28
               L 152,44 C 144,34 132,30 120,30 C 108,30 96,34 88,44 Z"/>
          <rect x="84" y="14" width="72" height="48" rx="7"
                fill="#0f1c2c" stroke="#2a4060" stroke-width="1.5"/>
          <rect x="90" y="20" width="60" height="28" rx="4"
                fill="#0c1828" stroke="#1c3048" stroke-width="1"/>
          <rect x="94"  y="25" width="14" height="14" rx="3" fill="#162036" stroke="#2a3d52" stroke-width="1"/>
          <rect x="113" y="25" width="14" height="14" rx="3" fill="#162036" stroke="#2a3d52" stroke-width="1"/>
          <rect x="132" y="25" width="14" height="14" rx="3" fill="#162036" stroke="#2a3d52" stroke-width="1"/>
          <circle cx="104" cy="54" r="3" fill="#0e1a2c" stroke="#1e3050" stroke-width="1"/>
          <circle cx="120" cy="54" r="3" fill="#0e1a2c" stroke="#1e3050" stroke-width="1"/>
          <circle cx="136" cy="54" r="3" fill="#0e1a2c" stroke="#1e3050" stroke-width="1"/>
        </g>

        <!-- Buckle -->
        <rect x="104" y="302" width="32" height="12" rx="6"
              fill="#1a2840" stroke="#2a3a50" stroke-width="1"/>
        <rect x="112" y="306" width="16" height="4" rx="2" fill="#243450"/>

        <!-- Structural seams -->
        <line fill="none" stroke="#243040" stroke-width="0.6" stroke-dasharray="4,5"
          x1="120" y1="78" x2="120" y2="308"/>
        <path fill="none" stroke="#1e2c3c" stroke-width="0.5" stroke-dasharray="3,6"
          d="M 26,110 C 68,106 172,106 214,110"/>

        <!-- ══ ACTUATORS — all zones always active, radio per zone ══ -->
        <g v-for="act in actuators" :key="`${side}-${act.id}`"
           @click="$emit('toggle', act.id)" style="cursor:pointer">
          <!-- Glow halo when selected -->
          <rect v-if="act.active"
            :x="act.x - 15" :y="act.y - 15" width="30" height="30" rx="6"
            fill="rgba(37,99,235,0.22)"/>
          <!-- Actuator pad -->
          <rect
            :x="act.x - 11" :y="act.y - 11" width="22" height="22" rx="3"
            :fill="act.active ? '#2563eb' : '#263545'"
            :stroke="act.active ? '#1d4ed8' : '#374d62'"
            stroke-width="1.5"
            :style="act.active ? 'filter:drop-shadow(0 0 5px rgba(37,99,235,0.7))' : ''"/>
          <!-- Index label -->
          <text :x="act.x" :y="act.y + 4.5" text-anchor="middle"
            font-family="'Share Tech Mono',monospace" font-size="9" font-weight="600"
            :fill="act.active ? '#ffffff' : 'rgba(160,190,220,0.7)'"
            pointer-events="none">{{ act.id }}</text>
        </g>

      </svg>
    </div>
  </div>
</template>

<script setup>
defineProps({
  side:      { type: String,  required: true },
  actuators: { type: Array,   required: true },
  pqOn:      { type: Boolean, default: false },
})
defineEmits(['toggle'])
</script>

<style scoped>
.vest-panel { display: flex; flex-direction: column; align-items: center; }
.vest-title {
  font-family: var(--font-label); font-size: 13px; font-weight: 700;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-sec);
  margin-bottom: 12px; padding-bottom: 8px;
  border-bottom: 1px solid var(--border); width: 100%; text-align: center;
}
.vest-wrap { width: 250px; }
.vest-wrap svg {
  width: 100%; height: auto; overflow: visible;
  filter: drop-shadow(0 6px 20px rgba(0,0,0,0.14));
}
</style>
