import { Award, Zap, MessageCircle, TrendingUp, LucideIcon } from 'lucide-react'

interface Benefit {
  icon: LucideIcon
  title: string
  description: string
}

const benefits: Benefit[] = [
  { icon: Award, title: 'Public Credit', description: 'Your contributions appear in GitHub history.' },
  { icon: Zap, title: 'Shape the Product', description: 'Propose improvements and discuss them in the open.' },
  { icon: MessageCircle, title: 'Work with the Team', description: 'Collaborate with maintainers through issues and pull requests.' },
  { icon: TrendingUp, title: 'Build Experience', description: 'Work on real developer tools and grow your portfolio.' },
]

export function ContributorBenefits() {
  return (
    <div className="grid gap-8 mt-16 border-b border-border py-12">
      <div>
        <h2 className="text-3xl text-foreground mb-4">Benefits for contributors</h2>
        <p className="text-lg text-foreground-lighter">
          Contributions are public and help shape Openstead. There is no paid contributor program at this time.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-y-8 gap-x-6">
        {benefits.map((benefit) => {
          const Icon = benefit.icon
          return (
            <div key={benefit.title} className="grid gap-3">
              <Icon className="h-6 w-6 text-foreground" />
              <h3 className="text-xl text-foreground">{benefit.title}</h3>
              <p className="text-foreground-lighter">{benefit.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
