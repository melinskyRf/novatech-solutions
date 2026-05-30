import { Section } from '@/components/ui/Section'
import { company } from '@/data/company'

export function About() {
  return (
    <Section
      id="sobre"
      title="Sobre a NovaTech"
      subtitle="Desde 2018 a ajudar empresas portuguesas a competir com tecnologia de classe mundial."
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-slate-300 leading-relaxed">
            A {company.name} nasceu com uma missão simples: tornar a tecnologia acessível e
            estratégica para PMEs. Acreditamos que software bem construído transforma operações,
            reduz custos e abre novos mercados.
          </p>
          <p className="mt-4 text-slate-300 leading-relaxed">
            Trabalhamos com metodologias ágeis, entregas incrementais e comunicação transparente —
            para que saiba exactamente onde está cada euro investido.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {company.values.map((value) => (
            <div
              key={value.title}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-5"
            >
              <h3 className="font-semibold text-cyan-400">{value.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <h3 className="mb-8 text-xl font-semibold text-white">A nossa equipa</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {company.team.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-4 rounded-xl border border-slate-800 p-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 text-sm font-bold text-slate-950">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div>
                <p className="font-medium text-white">{member.name}</p>
                <p className="text-sm text-slate-400">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
