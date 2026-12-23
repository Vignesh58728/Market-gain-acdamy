const WEB3FORMS_ACCESS_KEY = '31e327bb-9d98-49e6-9d36-220a9854b0a0'
const WHATSAPP_NUMBER = '919791062999'

export interface InquiryPayload {
  subject: string
  name: string
  email: string
  phone?: string
  location?: string
  message?: string
}

export function buildWhatsAppInquiryUrl(payload: InquiryPayload): string {
  const lines = [
    `*${payload.subject}*`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : '',
    payload.location ? `Location: ${payload.location}` : '',
    payload.message ? `Message: ${payload.message}` : '',
  ].filter(Boolean)

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

export async function submitInquiry(
  payload: InquiryPayload,
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: payload.subject,
        from_name: 'Market Gain Academy Website',
        name: payload.name,
        email: payload.email,
        phone: payload.phone || 'N/A',
        location: payload.location || 'N/A',
        message: payload.message || payload.subject,
      }),
    })

    const data = (await res.json()) as { success?: boolean; message?: string }
    if (!res.ok || !data.success) {
      return {
        ok: false,
        error: data.message || 'Unable to send email right now. Please try WhatsApp below.',
      }
    }
    return { ok: true }
  } catch {
    return {
      ok: false,
      error: 'Network error while sending email. Please send via WhatsApp below.',
    }
  }
}
