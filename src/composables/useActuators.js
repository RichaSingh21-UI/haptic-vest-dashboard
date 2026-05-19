import { reactive, computed } from 'vue'

const FRONT_ACTUATORS = [
  { id: 17, x: 80,  y: 68,  zone: 'zone-upper-front', active: true  },
  { id: 16, x: 120, y: 68,  zone: 'zone-upper-front', active: true  },
  { id: 11, x: 62,  y: 100, zone: 'zone-upper-front', active: false },
  { id: 14, x: 100, y: 95,  zone: 'zone-upper-front', active: true  },
  { id: 4,  x: 138, y: 100, zone: 'zone-upper-front', active: true  },
  { id: 2,  x: 55,  y: 120, zone: 'zone-upper-front', active: false },
  { id: 19, x: 100, y: 118, zone: 'zone-upper-front', active: true  },
  { id: 18, x: 80,  y: 120, zone: 'zone-upper-front', active: true  },
  { id: 1,  x: 55,  y: 145, zone: 'zone-lower-front', active: true  },
  { id: 10, x: 100, y: 142, zone: 'zone-lower-front', active: false },
  { id: 0,  x: 55,  y: 210, zone: 'zone-lower-front', active: false },
  { id: 15, x: 100, y: 210, zone: 'zone-lower-front', active: true  },
]

const BACK_ACTUATORS = [
  { id: 5,  x: 80,  y: 68,  zone: 'zone-upper-back', active: true  },
  { id: 9,  x: 120, y: 68,  zone: 'zone-upper-back', active: true  },
  { id: 6,  x: 80,  y: 95,  zone: 'zone-upper-back', active: false },
  { id: 13, x: 120, y: 95,  zone: 'zone-upper-back', active: true  },
  { id: 7,  x: 80,  y: 120, zone: 'zone-upper-back', active: true  },
  { id: 8,  x: 120, y: 120, zone: 'zone-upper-back', active: false },
  { id: 14, x: 100, y: 95,  zone: 'zone-upper-back', active: true  },
  { id: 11, x: 62,  y: 100, zone: 'zone-upper-back', active: false },
  { id: 18, x: 80,  y: 145, zone: 'zone-upper-back', active: true  },
  { id: 10, x: 120, y: 145, zone: 'zone-upper-back', active: false },
  { id: 3,  x: 80,  y: 210, zone: 'zone-lower-back', active: false },
  { id: 12, x: 120, y: 210, zone: 'zone-lower-back', active: true  },
  { id: 15, x: 100, y: 230, zone: 'zone-lower-back', active: false },
]

export function useActuators() {
  const frontActuators = reactive(FRONT_ACTUATORS.map(a => ({ ...a })))
  const backActuators  = reactive(BACK_ACTUATORS.map(a => ({ ...a })))

  const totalActuators  = computed(() => frontActuators.length + backActuators.length)
  const activeActuators = computed(() =>
    frontActuators.filter(a => a.active).length +
    backActuators.filter(a => a.active).length
  )

  function toggleActuator(side, id) {
    const list = side === 'front' ? frontActuators : backActuators
    const act  = list.find(a => a.id === id)
    if (act) act.active = !act.active
    return act
  }

  return { frontActuators, backActuators, totalActuators, activeActuators, toggleActuator }
}
