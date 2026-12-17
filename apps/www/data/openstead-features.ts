import {
  FEATURE_CTA_MARKER,
  PRODUCT_STAGES,
  features as upstreamFeatures,
  type FeatureType,
} from './features'

// Preserve every upstream feature page. Publish Openstead-specific copy only
// where there is a known project flow; keep the others clearly unverified.
const copy: Record<string, { subtitle: string; description: string }> = {
  'postgres-database': {
    subtitle: 'A Postgres database for every Openstead project.',
    description: `Create a Postgres project and work with your schema and data in Openstead Studio. Use standard SQL and Postgres tools to build your application.

${FEATURE_CTA_MARKER}`,
  },
  'auto-generated-rest-api': {
    subtitle: 'Access your Postgres data through a REST API.',
    description: `Openstead exposes your project database through PostgREST. The API follows your database schema and respects the access rules you configure.

${FEATURE_CTA_MARKER}`,
  },
  'postgres-extensions': {
    subtitle: 'Extend Postgres from your project.',
    description: `Use supported Postgres extensions to add database capabilities without maintaining a separate service. Check the extension list in your project before enabling one.

${FEATURE_CTA_MARKER}`,
  },
  'database-connections': {
    subtitle: 'Connect with standard Postgres tools.',
    description: `Use your project connection details to work with Postgres from a compatible client or application. Keep database credentials in a secret store.

${FEATURE_CTA_MARKER}`,
  },
  'email-login': {
    subtitle: 'Let users sign in with email.',
    description: `Add email-based accounts to your application and manage users in your Openstead project.

${FEATURE_CTA_MARKER}`,
  },
  'passwordless-login-via-magicklink': {
    subtitle: 'Let users sign in with an email link.',
    description: `Send a sign-in link so users can access your application without setting a password.

${FEATURE_CTA_MARKER}`,
  },
  'row-level-security': {
    subtitle: 'Control access to rows in Postgres.',
    description: `Write Postgres row-level security policies to define which records each role can read or change.

${FEATURE_CTA_MARKER}`,
  },
  'file-storage': {
    subtitle: 'Store and organize application files.',
    description: `Create storage buckets for files used by your application and configure access from your Openstead project.

${FEATURE_CTA_MARKER}`,
  },
  'email-templates': {
    subtitle: 'Customize authentication emails.',
    description: `Edit the messages your project sends for authentication flows, including confirmation and recovery.

${FEATURE_CTA_MARKER}`,
  },
}

export const features: FeatureType[] = upstreamFeatures
  .map((feature) => {
    const { heroImageLight, docsUrl, blogUrl, status, ...publishedFeature } = feature
    const verified = copy[feature.slug]
    return {
      ...publishedFeature,
      title: feature.title.replace(/^Supabase /, ''),
      subtitle:
        verified?.subtitle ?? 'Availability in Openstead has not been verified.',
      description:
        verified?.description ??
        'This feature page is retained from the upstream catalog. Openstead has not verified or announced support for this capability. Check your project settings before relying on it.',
      heroImage: '',
      hideHero: true,
      ...(verified
        ? {
            status: {
              stage: PRODUCT_STAGES.PUBLIC_BETA,
              availableOnSelfHosted: false,
            },
          }
        : {}),
    }
  })
