;(async () => {
  const panel = document.querySelector('.home-views')
  if (!panel || !/^https?:$/.test(location.protocol)) return
  // Prerendering or opening a background tab should not count until viewed.
  if (document.visibilityState !== 'visible') {
    await new Promise(resolve => {
      function activate() {
        if (document.visibilityState !== 'visible') return
        document.removeEventListener('visibilitychange', activate)
        resolve()
      }
      document.addEventListener('visibilitychange', activate)
    })
  }
  async function read(method) {
    const res = await fetch('/api/home-views', {
      method, headers: { 'X-Lu-Page': 'home' }, cache: 'no-store',
      credentials: 'omit', signal: AbortSignal.timeout(9000)
    })
    if (!res.ok) throw new Error('Counter unavailable')
    return res.json()
  }
  try {
    // Never retry a write when its outcome is unknown.
    const { total, since, days } = await read('POST').catch(() => read('GET'))
    if (!Number.isSafeInteger(total) || !since) return
    const format = n => n.toLocaleString('en-US')
    panel.querySelector('strong').textContent = format(total)
    const start = panel.querySelector('time')
    start.dateTime = start.textContent = since
    const dates = Object.keys(days).sort()
    const last = Date.parse(dates.at(-1))
    const peak = Math.max(1, ...Object.values(days))
    for (let i = 6; i >= 0; i--) {
      const date = new Date(last - i * 86400000).toISOString().slice(0, 10)
      const n = days[date]
      const item = document.createElement('li')
      const label = document.createElement('time')
      label.dateTime = date
      label.textContent = date.slice(5).replace('-', '/')
      const bar = document.createElement('i')
      bar.style.height = n ? Math.max(3, n / peak * 40) + 'px' : '0'
      item.append(n == null ? '—' : format(n), bar, label)
      panel.querySelector('ol').append(item)
    }
    panel.addEventListener('toggle', () => {
      if (panel.open) panel.scrollIntoView({ block: 'nearest', behavior:
        matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    })
    panel.hidden = false
  } catch { /* Keep the footer clean when statistics are offline. */ }
})()
