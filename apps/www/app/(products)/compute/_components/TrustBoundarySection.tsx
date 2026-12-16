import SectionContainerWithCn from '~/components/Layouts/SectionContainerWithCn'
import { EyeOff, KeyRound, Network, Plug, ScanSearch, ShieldCheck } from 'lucide-react'

const features = [
  {
    title: 'Short-lived credentials',
    paragraph: 'Credentials and their scope will be documented for alpha participants.',
    icon: <KeyRound className="w-5 h-5" strokeWidth={1.4} />,
  },
  {
    title: 'Zero-config data access',
    paragraph: 'Connect to project services using configured credentials.',
    icon: <Plug className="w-5 h-5" strokeWidth={1.4} />,
  },
  {
    title: 'Per-workload firewalls',
    paragraph: 'Network access controls are under development.',
    icon: <Network className="w-5 h-5" strokeWidth={1.4} />,
  },
  {
    title: 'Cloaked secrets',
    paragraph: 'Keep secrets outside of source code and scope them to workloads.',
    icon: <EyeOff className="w-5 h-5" strokeWidth={1.4} />,
  },
  {
    title: 'Patched automatically',
    paragraph: 'Runtime maintenance is managed by Openstead.',
    icon: <ShieldCheck className="w-5 h-5" strokeWidth={1.4} />,
  },
  {
    title: 'Dependency scanning',
    paragraph: 'Review dependencies before deploying your workload.',
    icon: <ScanSearch className="w-5 h-5" strokeWidth={1.4} />,
  },
]

export function TrustBoundarySection() {
  return (
    <SectionContainerWithCn spacing="sections">
      <div className="flex flex-col gap-4 max-w-xl">
        <span className="text-foreground-muted font-mono text-xs uppercase tracking-widest">
          Security
        </span>
        <h2 className="text-2xl md:text-4xl text-foreground">
          One trust boundary,
          <span className="text-foreground-lighter block">preconfigured</span>
        </h2>
        <p className="text-foreground-lighter text-sm lg:text-base">
          Compute security controls are being verified during the private alpha. Access to project
          data must be explicitly configured for each workload.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-surface-75 border border-border rounded-lg p-6 flex flex-col gap-3"
          >
            <div className="text-foreground-lighter" aria-hidden>
              {feature.icon}
            </div>
            <h3 className="text-foreground text-base font-medium">{feature.title}</h3>
            <p className="text-foreground-lighter text-sm">{feature.paragraph}</p>
          </div>
        ))}
      </div>
    </SectionContainerWithCn>
  )
}
