export interface Service {
  id: string
  title: string
  description: string
  icon: string
}

export const services: Service[] = [
  {
    id: 'web',
    title: 'Desenvolvimento Web',
    description:
      'Sites e aplicações web rápidas, acessíveis e optimizadas para SEO — de landing pages a plataformas complexas.',
    icon: '🌐',
  },
  {
    id: 'mobile',
    title: 'Apps Mobile',
    description:
      'Aplicações nativas e multiplataforma para iOS e Android, com UX pensada para retenção e conversão.',
    icon: '📱',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    description:
      'Migração para cloud, CI/CD, monitorização e infraestrutura como código — menos downtime, mais escala.',
    icon: '☁️',
  },
  {
    id: 'ai',
    title: 'Consultoria em IA',
    description:
      'Integração de modelos de linguagem, automação inteligente e estratégia de dados alinhada com o negócio.',
    icon: '🤖',
  },
]
