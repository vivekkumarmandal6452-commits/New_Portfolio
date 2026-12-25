export const contactTopics = ['Website or web app', 'Video editing', 'Website + video', 'Job or internship'] as const
export type ContactTopic = (typeof contactTopics)[number]

const OPEN_CONTACT = 'portfolio:open-contact'

/** Opens the contact form from anywhere on the page, with the topic already chosen. */
export function openContactForm(topic?: ContactTopic) {
  window.dispatchEvent(new CustomEvent<ContactTopic | undefined>(OPEN_CONTACT, { detail: topic }))
}

export function onOpenContactForm(handler: (topic?: ContactTopic) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<ContactTopic | undefined>).detail ?? undefined)
  window.addEventListener(OPEN_CONTACT, listener)
  return () => window.removeEventListener(OPEN_CONTACT, listener)
}
