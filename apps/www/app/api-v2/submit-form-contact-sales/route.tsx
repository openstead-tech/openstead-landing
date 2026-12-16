import * as Sentry from '@sentry/nextjs'

const portalId = process.env.HUBSPOT_PORTAL_ID || '150004485'
const formId = process.env.HUBSPOT_SALES_FORM_GUID || 'ab3e9e13-bc6a-4abe-93b0-f5e4f5f0a257'
const reply = (message: string, status: number) => Response.json({ message }, { status })

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return reply('Invalid submission', 400)
  }

  if (body.honeypot) return reply('Submission received', 200)

  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : ''
  const secondName = typeof body.secondName === 'string' ? body.secondName.trim() : ''
  const companyEmail = typeof body.companyEmail === 'string' ? body.companyEmail.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!firstName || !secondName || !companyEmail || !message || body.privacyConsent !== true) {
    return reply('Complete all fields and agree to the Privacy Policy', 422)
  }
  if (firstName.length > 100 || secondName.length > 100 || message.length > 5000) {
    return reply('One or more fields are too long', 422)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(companyEmail) || companyEmail.length > 254) {
    return reply('Enter a valid email address', 422)
  }

  try {
    const response = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          fields: [
            { objectTypeId: '0-1', name: 'firstname', value: firstName },
            { objectTypeId: '0-1', name: 'lastname', value: secondName },
            { objectTypeId: '0-1', name: 'email', value: companyEmail },
            { objectTypeId: '0-1', name: 'message', value: message },
          ],
          context: {
            pageUri: 'https://openstead.tech/contact/sales',
            pageName: 'Openstead Sales Inquiry',
          },
          legalConsentOptions: {
            consent: {
              consentToProcess: true,
              text: 'I have read and understood the Openstead Privacy Policy.',
            },
          },
        }),
      }
    )

    if (!response.ok) {
      Sentry.captureMessage(`HubSpot sales form submission failed: ${response.status}`)
      return reply('We could not send your request. Please try again.', 502)
    }
    return reply('Submission received', 200)
  } catch (error) {
    Sentry.captureException(error)
    return reply('We could not send your request. Please try again.', 502)
  }
}
