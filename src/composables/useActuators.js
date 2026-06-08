import { reactive, computed } from 'vue'

// Front vest actuators — positions match reference image
// Upper zone: 17,16,14,11,4,2,19,18,10,1   Lower zone: 0,15
const FRONT = [
  { id:17, x:82,  y:72,  zone:'upper' },
  { id:16, x:122, y:72,  zone:'upper' },
  { id:11, x:60,  y:105, zone:'upper' },
  { id:14, x:102, y:100, zone:'upper' },
  { id:4,  x:142, y:105, zone:'upper' },
  { id:2,  x:52,  y:128, zone:'upper' },
  { id:19, x:102, y:122, zone:'upper' },
  { id:18, x:78,  y:128, zone:'upper' },
  { id:10, x:116, y:128, zone:'upper' },
  { id:1,  x:54,  y:150, zone:'upper' },
  { id:7,  x:130, y:150, zone:'upper' },
  { id:0,  x:54,  y:218, zone:'lower' },
  { id:15, x:102, y:215, zone:'lower' },
  { id:3,  x:148, y:218, zone:'lower' },
]

// Back vest actuators — positions match reference image
// Upper zone: 5,9,6,13,14,11,18,10,7,8   Lower zone: 17,3,12,15
const BACK = [
  { id:5,  x:82,  y:72,  zone:'upper' },
  { id:9,  x:122, y:72,  zone:'upper' },
  { id:6,  x:78,  y:100, zone:'upper' },
  { id:13, x:124, y:100, zone:'upper' },
  { id:14, x:102, y:100, zone:'upper' },
  { id:11, x:60,  y:110, zone:'upper' },
  { id:17, x:102, y:58,  zone:'upper' },
  { id:18, x:78,  y:128, zone:'upper' },
  { id:10, x:124, y:128, zone:'upper' },
  { id:7,  x:78,  y:150, zone:'upper' },
  { id:8,  x:124, y:150, zone:'upper' },
  { id:3,  x:78,  y:215, zone:'lower' },
  { id:12, x:124, y:215, zone:'lower' },
  { id:15, x:102, y:230, zone:'lower' },
]

export function useActuators() {
  const frontActuators = reactive(FRONT.map(a => ({ ...a, active: true  })))
  const backActuators  = reactive(BACK.map(a  => ({ ...a, active: false })))

  const totalActuators  = computed(() => frontActuators.length + backActuators.length)
  const activeActuators = computed(() =>
    [...frontActuators, ...backActuators].filter(a => a.active).length
  )

  // Only one zone is selectable at a time per side
  function toggleActuator(side, id) {
    const list = side === 'front' ? frontActuators : backActuators
    const act  = list.find(a => a.id === id)
    if (act) act.active = !act.active
    return act
  }

  return { frontActuators, backActuators, totalActuators, activeActuators, toggleActuator }
}
