import { Section } from '@/components/ui/Section'
import { services } from '@/data/services'

export function Services() {
  return (
    <Section
      id="servicos"
      title="Os nossos serviços"
      subtitle="Soluções completas de ponta a ponta, desde a ideia até à produção."
      className="bg-slate-900/30"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <article
            key={service.id}
            className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-cyan-500/40 hover:bg-slate-900"
          >
            <span className="text-3xl" role="img" aria-hidden="true">
              {service.icon}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-white">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
