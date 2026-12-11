// Single place for contact details and links. Edit here and the whole site follows.
export const site = {
  name: 'SyntaxAutomate',
  domain: 'syntaxautomate.com',
  email: 'hello@syntaxautomate.com',
  // Business WhatsApp. Country code plus number, digits only.
  whatsapp: '923003364123',
  phoneDisplay: '+92 300 3364123',
  linkedin: 'https://www.linkedin.com/in/adeelahmedk4',
  github: 'https://github.com/AdeelAhmedKhan',
  location: 'Karachi, Pakistan. Working worldwide.',
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export const defaultWhatsAppMessage =
  'Hi SyntaxAutomate, I want to talk about an AI or automation project. Here is what we need:'
