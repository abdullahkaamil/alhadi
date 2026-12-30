import messages from '~/data/persian.json'
export function persian(text: string): string {
  return (messages as Record<string, string>)[text] ?? text
}
export function persianData<T>(value: T): T {
  if (typeof value === 'string') return persian(value) as T
  if (Array.isArray(value)) return value.map(persianData) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, persianData(item)])) as T
  return value
}
