import { ref } from 'vue'

export function useActivityLog(maxEntries = 30) {
  const log = ref([])

  function addLog(msg, type = '') {
    const now  = new Date()
    const pad  = (n) => String(n).padStart(2, '0')
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    log.value.unshift({ time, msg, type })
    if (log.value.length > maxEntries) log.value.pop()
  }

  function clearLog() {
    log.value = []
  }

  return { log, addLog, clearLog }
}
