export function priceColor(change: number): string {
  if (change > 0) return 'text-accent-green'
  if (change < 0) return 'text-accent-red'
  return 'text-text-muted'
}

export function priceBgColor(change: number): string {
  if (change > 0) return 'bg-accent-green/10 text-accent-green'
  if (change < 0) return 'bg-accent-red/10 text-accent-red'
  return 'bg-text-muted/10 text-text-muted'
}

export function chartColor(change: number): string {
  return change >= 0 ? '#00d4aa' : '#ef4444'
}

export function chartGradientId(change: number): string {
  return change >= 0 ? 'chartGradientGreen' : 'chartGradientRed'
}
