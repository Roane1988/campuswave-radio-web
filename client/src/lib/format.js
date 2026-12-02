export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export function getTodayName() {
  const name = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())
  return DAYS.includes(name) ? name : DAYS[0]
}

export function formatDate(value) {
  if (!value) return ''
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T12:00:00`)
    : new Date(value)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function formatShowTime(show) {
  if (!show) return ''
  const end = show.end === '24:00' ? '00:00' : show.end
  return `${show.start} – ${end}`
}
