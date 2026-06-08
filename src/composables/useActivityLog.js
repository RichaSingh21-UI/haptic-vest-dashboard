import { ref } from 'vue'
export function useActivityLog(max = 30) {
  const log = ref([])
  function addLog(msg, type = '') {
    const now = new Date()
    const p = n => String(n).padStart(2,'0')
    log.value.unshift({ time:`${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())}`, msg, type })
    if (log.value.length > max) log.value.pop()
  }
  return { log, addLog }
}
