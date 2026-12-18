import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/SiteButton'
import { pricingPlans } from '@/data/pricing'

export function Pricing() {
  return (
    <Section
      id="precos"
      title="Planos e preços"
      subtitle="Transparência nos valores. Todos os planos podem ser adaptados às suas necessidades."
      className="bg-slate-900/30"
    >
      <div className="grid gap-8 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <article
            key={plan.id}
            className={`relative flex flex-col rounded-2xl border p-8 ${
              plan.highlighted
                ? 'border-cyan-500/50 bg-gradient-to-b from-cyan-950/40 to-slate-900 shadow-xl shadow-cyan-500/10'
                : 'border-slate-800 bg-slate-900/50'
            }`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan-500 px-3 py-0.5 text-xs font-semibold text-slate-950">
                Mais popular
              </span>
            )}
            <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
            <p className="mt-2 text-sm text-slate-400">{plan.description}</p>
            <p className="mt-6">
              {plan.price !== 'Sob consulta' && (
                <span className="text-sm text-slate-400">desde </span>
              )}
              <span className="text-4xl font-bold text-white">
                {plan.price === 'Sob consulta' ? plan.price : `€${plan.price}`}
              </span>
              {plan.period && <span className="text-slate-400">{plan.period}</span>}
            </p>
            <ul className="mt-8 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm text-slate-300">
                  <span className="text-cyan-400" aria-hidden="true">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                variant={plan.highlighted ? 'primary' : 'secondary'}
                href="#contacto"
                className="w-full"
              >
                Pedir proposta
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
