'use client'

import { MarketingForm } from 'marketing/forms'
import { parseAsString, useQueryState } from 'nuqs'

import { fields } from './PartnerIntakeForm.fields'

const successMessage = `We appreciate your interest in partnering with Openstead. Our team reviews every submission and will be in touch if there’s a good fit.`

interface PartnerIntakeFormProps {
  className?: string
}

export default function PartnerIntakeForm({ className }: PartnerIntakeFormProps) {
  const [partnerType] = useQueryState('partner_type', parseAsString.withDefault(''))

  return (
    <MarketingForm
      // forces a remount so the partnerType preset
      // applies whenever the URL value changes.
      key={partnerType}
      className={className}
      fields={fields}
      submitLabel="Submit application"
      disclaimer="Your application is sent to Openstead Inc. for partner review. See our [Privacy Policy](/privacy)."
      formRef={{ slug: 'partners', formId: 'become-a-partner' }}
      successMessage={successMessage}
      initialValues={partnerType ? { partner_type: partnerType } : undefined}
    />
  )
}
