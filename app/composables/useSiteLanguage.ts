import { persian, persianData } from '~/utils/persian'
export function useSiteLanguage() {
  const route = useRoute()
  const locale = computed<'en' | 'de' | 'fa'>(() => /^\/fa(?:\/|$)/.test(route.path) ? 'fa' : /^\/de(?:\/|$)/.test(route.path) ? 'de' : 'en')
  const isFa = computed(() => locale.value === 'fa')
  const ui = (german: string, english: string) => locale.value === 'de' ? german : isFa.value ? persian(english) : english
  const localizeData = <T>(value: T): T => isFa.value ? persianData(value) : value
  return { locale, isFa, ui, localizeData }
}
