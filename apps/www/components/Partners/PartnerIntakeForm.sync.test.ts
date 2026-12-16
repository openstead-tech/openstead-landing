import { describe, expect, it, vi } from 'vitest'

import { fields } from './PartnerIntakeForm.fields'
import { staticFormCrmRegistry } from '@/lib/staticFormCrm'

vi.mock('server-only', () => ({}))

describe('Openstead partner intake wiring', () => {
  const hubspot = staticFormCrmRegistry['partners/become-a-partner']?.hubspot

  it('uses the Openstead HubSpot form and stores full application details', () => {
    expect(hubspot?.portalId).toBe('150004485')
    expect(hubspot?.formGuid).toBe('f317a694-62af-41e3-ad05-dce72365f2c2')
    expect(hubspot?.aggregateMessage).toBe(true)
    expect(hubspot?.fieldMap).toEqual({ first_name: 'firstname', last_name: 'lastname', email: 'email' })
  })

  it('requires privacy consent and retains every application field', () => {
    expect(hubspot?.consentField).toBe('privacy_consent')
    expect(fields.find((field) => field.name === 'privacy_consent')).toMatchObject({
      type: 'checkbox',
      required: true,
    })
    expect(fields.map((field) => field.name)).toContain('partner_type')
    expect(fields.map((field) => field.name)).toContain('additional_details')
  })
})
