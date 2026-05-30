export interface PricingPlan {
  id: string
  name: string
  price: string
  period: string
  description: string
  features: string[]
  highlighted?: boolean
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '990',
    period: '/mês',
    description: 'Ideal para startups e PMEs que precisam de presença digital sólida.',
    features: [
      'Site institucional até 5 páginas',
      'Design responsivo',
      'Formulário de contacto',
      'Suporte por email (48h)',
      '1 revisão de conteúdo/mês',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    price: '2.490',
    period: '/mês',
    description: 'Para empresas em crescimento com necessidades web e cloud.',
    features: [
      'Tudo do Starter',
      'Aplicação web personalizada',
      'Integração com APIs',
      'Pipeline CI/CD básico',
      'Suporte prioritário (24h)',
      'Relatório mensal de performance',
    ],
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Sob consulta',
    period: '',
    description: 'Soluções à medida com equipa dedicada e SLA garantido.',
    features: [
      'Arquitectura escalável',
      'Equipa dedicada',
      'SLA 99,9% uptime',
      'Auditorias de segurança',
      'Consultoria em IA incluída',
      'Formação da equipa interna',
    ],
  },
]
