const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function formatPrice(value, purpose) {
  if (value == null || Number.isNaN(Number(value))) return '—'
  const base = priceFormatter.format(Number(value))
  return purpose === 'rent' ? `${base}/mo` : base
}

export function compactPrice(value) {
  const number = Number(value) || 0
  if (number >= 1000000) return `$${(number / 1000000).toFixed(number % 1000000 === 0 ? 0 : 1)}M`
  if (number >= 1000) return `$${Math.round(number / 1000)}K`
  return priceFormatter.format(number)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(Number(value) || 0)
}

export function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || '')
    .join('')
    .toUpperCase()
}
