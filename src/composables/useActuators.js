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
  // ── Upper Front (UF) ──
  { id: 17, x:  88, y:  90, zone: 'upper' },
  { id: 16, x: 150, y:  90, zone: 'upper' },
  { id: 11, x:  58, y: 122, zone: 'upper' },
  { id: 14, x:  99, y: 122, zone: 'upper' },
  { id:  2, x: 140, y: 122, zone: 'upper' },
  { id:  4, x: 180, y: 122, zone: 'upper' },
  { id: 18, x:  78, y: 152, zone: 'upper' },
  { id: 19, x: 160, y: 152, zone: 'upper' },
  // ── Lower Front (LF) ──
  { id: 10, x:  96, y: 196, zone: 'lower' },
  { id:  1, x: 142, y: 196, zone: 'lower' },
  { id: 15, x:  96, y: 242, zone: 'lower' },
  { id:  0, x: 142, y: 242, zone: 'lower' },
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
  const frontActuators = reactive(FRONT.map(a => ({ ...a, active: false })))
  const backActuators  = reactive(BACK.map(a  => ({ ...a, active: false })))

  const totalActuators  = computed(() => frontActuators.length + backActuators.length)
  const activeActuators = computed(() =>
    [...frontActuators, ...backActuators].filter(a => a.active).length
  )

  /**
   * Radio-select: clicking an actuator in the active zone
   * deselects any other in the same zone, then selects it.
   * Clicking the already-selected one deselects it.
   */
  function toggleActuator(side, id) {
    const list = side === 'front' ? frontActuators : backActuators
    const act  = list.find(a => a.id === id)
    if (!act) return null

    if (act.active) {
      act.active = false               // deselect if already active
    } else {
      list.forEach(a => {              // clear zone, then select
        if (a.zone === act.zone) a.active = false
      })
      act.active = true
    }
    return act
  }

  return { frontActuators, backActuators, totalActuators, activeActuators, toggleActuator }
}