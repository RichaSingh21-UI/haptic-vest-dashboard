import { reactive, computed } from 'vue'

/**
 * Exact layout from reference screenshots.
 * ViewBox: 240 x 330
 *
 * FRONT UF (upper front):
 *   Row 1: 17 (left),  16 (right)
 *   Row 2: 11 (far-L), 14 (ctr-L), 2 (ctr-R), 4 (far-R)
 *   Row 3: 18 (left),  19 (right)
 *
 * FRONT LF (lower front):
 *   Row 1: 10 (left),   1 (right)
 *   Row 2: 15 (left),   0 (right)
 *
 * BACK UB (upper back):
 *   Row 1:  5 (left),   9 (right)
 *   Row 2:  6 (left),  13 (right)
 *
 * BACK LB (lower back):
 *   Row 1:  7 (left),   8 (right)
 *   Row 2:  3 (left),  12 (right)
 *
 * Radio behavior: only ONE actuator active per zone per side at a time.
 */

const FRONT = [
  // ── Upper Front (UF): 17, 16, 11, 14, 2, 4 ──
  { id: 17, x:  88, y:  92, zone: 'upper' },
  { id: 16, x: 150, y:  92, zone: 'upper' },
  { id: 11, x:  58, y: 128, zone: 'upper' },
  { id: 14, x:  99, y: 128, zone: 'upper' },
  { id:  2, x: 140, y: 128, zone: 'upper' },
  { id:  4, x: 180, y: 128, zone: 'upper' },
  // ── Lower Front (LF): 18, 19, 10, 1, 15, 0 ──
  { id: 18, x:  72, y: 176, zone: 'lower' },
  { id: 19, x: 166, y: 176, zone: 'lower' },
  { id: 10, x:  96, y: 210, zone: 'lower' },
  { id:  1, x: 142, y: 210, zone: 'lower' },
  { id: 15, x:  96, y: 252, zone: 'lower' },
  { id:  0, x: 142, y: 252, zone: 'lower' },
]

const BACK = [
  // ── Upper Back (UB) ──
  { id:  5, x:  96, y:  98, zone: 'upper' },
  { id:  9, x: 142, y:  98, zone: 'upper' },
  { id:  6, x:  96, y: 144, zone: 'upper' },
  { id: 13, x: 142, y: 144, zone: 'upper' },
  // ── Lower Back (LB) ──
  { id:  7, x:  96, y: 192, zone: 'lower' },
  { id:  8, x: 142, y: 192, zone: 'lower' },
  { id:  3, x:  96, y: 240, zone: 'lower' },
  { id: 12, x: 142, y: 240, zone: 'lower' },
]

export function useActuators() {
  const FRONT_DEFAULTS = new Set([17, 18])
  const BACK_DEFAULTS  = new Set([5, 7])

  const frontActuators = reactive(FRONT.map(a => ({ ...a, active: FRONT_DEFAULTS.has(a.id) })))
  const backActuators  = reactive(BACK.map(a  => ({ ...a, active: BACK_DEFAULTS.has(a.id) })))

  const totalActuators  = computed(() => frontActuators.length + backActuators.length)
  const activeActuators = computed(() =>
    [...frontActuators, ...backActuators].filter(a => a.active).length
  )

  const activeFrontUpper = computed(() => frontActuators.find(a => a.zone === 'upper' && a.active) ?? null)
  const activeFrontLower = computed(() => frontActuators.find(a => a.zone === 'lower' && a.active) ?? null)
  const activeBackUpper  = computed(() => backActuators.find(a  => a.zone === 'upper' && a.active) ?? null)
  const activeBackLower  = computed(() => backActuators.find(a  => a.zone === 'lower' && a.active) ?? null)

  /**
   * Radio-select per zone: only one actuator active per zone (upper/lower) per side.
   * All zones are always clickable — no zone gating.
   * Clicking the already-selected actuator deselects it.
   */
  function toggleActuator(side, id) {
    const list = side === 'front' ? frontActuators : backActuators
    const act  = list.find(a => a.id === id)
    if (!act) return null

    if (act.active) return act         // already selected — no-op
    list.forEach(a => {                // clear zone, then select
      if (a.zone === act.zone) a.active = false
    })
    act.active = true
    return act
  }

  return { frontActuators, backActuators, totalActuators, activeActuators, toggleActuator,
           activeFrontUpper, activeFrontLower, activeBackUpper, activeBackLower }
}
