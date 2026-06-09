import { reactive, computed } from 'vue'

/**
 * Exact actuator indexes and positions from the Skinetic reference image.
 * ViewBox: 240 x 320
 *
 * FRONT (reading reference left-to-right, top-to-bottom):
 *   Row 1:        17(left),  16(right)
 *   Row 2:  11(far-left), 14(center), 2(center-right), 4(right)
 *   Row 3:        18(left), 10(center), 19(right)
 *   Row 4:              1(left), 7(right)
 *   Lower: 0(left), 15(center)
 *
 * BACK (reading reference):
 *   Row 1:        5(left),  9(right)
 *   Row 2:  17(center-top — just the single one)
 *   Row 3:  6(left), 13(right)
 *   Row 4:  11(far-left), 14(center)
 *   Row 5:  18(left), 10(right)
 *   Row 6:  7(left),  8(right)
 *   Lower:  3(left), 15(center), 12(right)
 */

const FRONT = [
  // Upper zone
  { id: 17, x:  88, y:  80, zone: 'upper' },
  { id: 16, x: 148, y:  80, zone: 'upper' },
  { id: 11, x:  60, y: 110, zone: 'upper' },
  { id: 14, x: 104, y: 106, zone: 'upper' },
  { id:  2, x: 136, y: 110, zone: 'upper' },
  { id:  4, x: 168, y: 108, zone: 'upper' },
  { id: 18, x:  80, y: 138, zone: 'upper' },
  { id: 10, x: 116, y: 134, zone: 'upper' },
  { id: 19, x: 148, y: 138, zone: 'upper' },
  { id:  1, x:  68, y: 162, zone: 'upper' },
  { id:  7, x: 154, y: 162, zone: 'upper' },
  // Lower zone
  { id:  0, x:  68, y: 252, zone: 'lower' },
  { id: 15, x: 120, y: 248, zone: 'lower' },
]

const BACK = [
  // Upper zone
  { id:  5, x:  82, y:  80, zone: 'upper' },
  { id:  9, x: 152, y:  80, zone: 'upper' },
  { id: 17, x: 120, y:  68, zone: 'upper' },
  { id:  6, x:  82, y: 108, zone: 'upper' },
  { id: 13, x: 152, y: 108, zone: 'upper' },
  { id: 11, x:  60, y: 118, zone: 'upper' },
  { id: 14, x: 116, y: 116, zone: 'upper' },
  { id: 18, x:  82, y: 140, zone: 'upper' },
  { id: 10, x: 148, y: 140, zone: 'upper' },
  { id:  7, x:  82, y: 164, zone: 'upper' },
  { id:  8, x: 148, y: 164, zone: 'upper' },
  // Lower zone
  { id:  3, x:  82, y: 248, zone: 'lower' },
  { id: 15, x: 120, y: 256, zone: 'lower' },
  { id: 12, x: 152, y: 248, zone: 'lower' },
]

export function useActuators() {
  const frontActuators = reactive(FRONT.map(a => ({ ...a, active: true  })))
  const backActuators  = reactive(BACK.map(a  => ({ ...a, active: false })))

  const totalActuators  = computed(() => frontActuators.length + backActuators.length)
  const activeActuators = computed(() =>
    [...frontActuators, ...backActuators].filter(a => a.active).length
  )

  function toggleActuator(side, id) {
    const list = side === 'front' ? frontActuators : backActuators
    const act  = list.find(a => a.id === id)
    if (act) act.active = !act.active
    return act
  }

  return { frontActuators, backActuators, totalActuators, activeActuators, toggleActuator }
}
