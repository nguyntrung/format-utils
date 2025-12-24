export type Platform = 'mt4' | 'mt5'

export function formatMT(input: string, platform: Platform) {
  const lines = input
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean)

  if (platform === 'mt4') {
    return `#${lines.join(',')}`
  }

  // mt5
  return lines.map(id => `#${id}`).join(',')
}
