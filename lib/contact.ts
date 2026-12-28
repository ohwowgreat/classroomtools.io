export const contactEmail = 'dogan.arslanoglu@bnds.cn'

export function mailto(subject: string, body?: string) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`
}
