import 'server-only'

import type { GoFormCrmConfig } from 'marketing'

/**
 * CRM config for forms on hand-authored pages that aren't part of the /go
 * page registry. Keyed by `${slug}/${formId}` to match the shape resolved
 * from `getGoPageBySlug` for consistency. See registerFormCrm.ts.
 */
export const staticFormCrmRegistry: Record<string, GoFormCrmConfig> = {
  'partners/become-a-partner': {
    hubspot: {
      portalId: '150004485',
      formGuid: 'f317a694-62af-41e3-ad05-dce72365f2c2',
      aggregateMessage: true,
      consentField: 'privacy_consent',
      consent: 'I agree that Openstead Inc. may store and process my partner application to review and respond to it.',
      fieldMap: {
        first_name: 'firstname',
        last_name: 'lastname',
        email: 'email',
      },
    },
  },
}
