import type { GoPageInput } from 'marketing'

const page: GoPageInput = {
  template: 'lead-gen',
  slug: 'multigres-early-access',
  metadata: {
    title: 'Dedicated Postgres - Request access | Openstead',
    description:
      'Talk to our team about dedicated Postgres capacity, high availability, and production migrations on Openstead.',
    ogImage: '/brand-assets/openstead-mark.svg',
  },
  hero: {
    title: 'Postgres on Openstead',
    subtitle: 'Dedicated capacity',
    description:
      'Need dedicated capacity, custom sizing, or migration help for your Postgres workload? Share your details and our team will reach out.',
    image: {
      src: '/brand-assets/openstead-mark.svg',
      alt: 'Openstead',
      width: 1200,
      height: 800,
    },
    ctas: [
      {
        label: 'Request access',
        href: '#form',
        variant: 'primary',
      },
      {
        label: 'Contact sales',
        href: '/contact/sales',
        variant: 'secondary',
      },
    ],
  },
  sections: [
    {
      type: 'feature-grid',
      className: 'border-y border-muted bg-surface-75 py-16 sm:py-24',
      title: 'Dedicated Postgres for production workloads',
      description: 'Works alongside Openstead Auth, Storage, Edge Functions, and Studio.',
      columns: 3,
      items: [
        {
          title: 'Dedicated resources',
          description:
            'Configure CPU, memory, and storage sizing tailored to your application workload.',
        },
        {
          title: 'Portable Postgres',
          description:
            'Standard Postgres with full SQL access, extensions, and zero proprietary lock-in.',
        },
        {
          title: 'Guided onboarding',
          description: 'Work directly with our team on sizing, setup, and migration planning.',
        },
      ],
    },
    {
      type: 'form',
      id: 'form',
      className: 'pt-4 pb-16 sm:pt-8 sm:pb-24',
      title: 'Request dedicated Postgres access',
      description:
        'Share your work email and Openstead organization or project slug. Our team will review your requirements and follow up with next steps.',
      fields: [
        {
          type: 'text',
          name: 'first_name',
          label: 'First name',
          placeholder: 'Jane',
          half: true,
          required: true,
        },
        {
          type: 'text',
          name: 'last_name',
          label: 'Last name',
          placeholder: 'Doe',
          half: true,
          required: true,
        },
        {
          type: 'email',
          name: 'email',
          label: 'Email address',
          placeholder: 'Work email',
          required: true,
        },
        {
          type: 'text',
          name: 'org_slug',
          label: 'Openstead organization or project slug',
          placeholder: 'acme-inc',
          description: 'Optional: share the slug from your Openstead Studio URL.',
          required: false,
        },
        {
          type: 'checkbox',
          name: 'privacy_consent',
          label: 'I have read and understood the Openstead Privacy Policy.',
          required: true,
        },
      ],
      submitLabel: 'Request access',
      successRedirect: '/go/multigres-early-access/thank-you',
      disclaimer:
        'By submitting this form, I confirm that I have read and understood the [Privacy Policy](/privacy).',
      crm: {
        hubspot: {
          portalId: '150004485',
          formGuid: 'ab3e9e13-bc6a-4abe-93b0-f5e4f5f0a257',
          aggregateMessage: true,
          consentField: 'privacy_consent',
          consent: 'I have read and understood the Openstead Privacy Policy.',
          fieldMap: {
            first_name: 'firstname',
            last_name: 'lastname',
            email: 'email',
          },
        },
      },
    },
  ],
}

export default page
