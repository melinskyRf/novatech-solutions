import { company } from '@/data/company'
import { Button } from '@/components/ui/SiteButton'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative scroll-mt-24 overflow-hidden py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-sm font-medium text-cyan-300">
          Software · Cloud · IA
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
          {company.tagline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-400 md:text-xl">{company.description}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="#contacto">Fale connosco</Button>
          <Button variant="secondary" href="#servicos">
            Ver serviços
          </Button>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-slate-800 pt-10 sm:grid-cols-4">
          {[
            { label: 'Clientes', value: '120+' },
            { label: 'Projectos', value: '250+' },
            { label: 'Anos', value: `${new Date().getFullYear() - company.founded}+` },
            { label: 'Satisfação', value: '98%' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-sm text-slate-500">{stat.label}</dt>
              <dd className="mt-1 text-2xl font-bold text-cyan-400">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
