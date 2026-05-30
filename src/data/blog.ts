export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  author: string
  readTime: string
  content: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'transformacao-digital-2026',
    title: 'Transformação digital em 2026: por onde começar',
    excerpt:
      'Um guia prático para PMEs portuguesas que querem modernizar processos sem grandes investimentos iniciais.',
    date: '2026-05-10',
    author: 'Ana Silva',
    readTime: '6 min',
    content: [
      'A transformação digital deixou de ser um luxo reservado às grandes empresas. Em 2026, as PMEs portuguesas têm acesso a ferramentas cloud acessíveis, APIs abertas e modelos de IA que democratizam a automação.',
      'O primeiro passo não é comprar software — é mapear processos manuais que consomem tempo da equipa. Priorize tarefas repetitivas com alto volume: facturação, agendamentos, relatórios.',
      'Depois, escolha uma stack moderna mas pragmática: React ou Vue no frontend, Node ou Python no backend, e infraestrutura gerida (Vercel, AWS, Azure) para reduzir custos operacionais.',
      'Na NovaTech, acompanhamos clientes com roadmaps de 90 dias: diagnóstico, MVP funcional e iteração com métricas claras de ROI.',
    ],
  },
  {
    slug: 'seguranca-cloud-essencial',
    title: 'Segurança na cloud: 5 práticas essenciais',
    excerpt:
      'Proteja os seus dados na cloud com políticas de acesso, encriptação e monitorização contínua.',
    date: '2026-04-22',
    author: 'João Pereira',
    readTime: '5 min',
    content: [
      'Migrar para a cloud traz agilidade, mas também novos vectores de ataque. A boa notícia: a maioria das violações resulta de más configurações, não de falhas dos fornecedores.',
      '1. Princípio do menor privilégio — cada utilizador e serviço só deve ter as permissões estritamente necessárias.',
      '2. Autenticação multifactor obrigatória para todos os acessos administrativos.',
      '3. Encriptação em trânsito e em repouso, com rotação regular de chaves.',
      '4. Logs centralizados e alertas automáticos para actividades anómalas.',
      '5. Backups testados regularmente — um backup que nunca foi restaurado não é backup.',
    ],
  },
  {
    slug: 'react-ecossistema-2026',
    title: 'React em 2026: o que mudou no ecossistema',
    excerpt:
      'Server Components, React 19 e ferramentas como Vite tornam o desenvolvimento frontend mais rápido do que nunca.',
    date: '2026-03-15',
    author: 'Sofia Mendes',
    readTime: '7 min',
    content: [
      'O ecossistema React amadureceu significativamente. Com React 19, features como Actions e melhorias de hidratação simplificam formulários e dados do servidor.',
      'Vite 6+ oferece builds quase instantâneos em desenvolvimento e bundles optimizados para produção. Combinado com TypeScript, torna-se a escolha padrão para novos projectos.',
      'Tailwind CSS v4 integra-se nativamente com Vite, eliminando ficheiros de configuração complexos e acelerando o design system.',
      'Para equipas em Portugal, a combinação React + Vite + deploy estático (Vercel/Netlify) reduz custos e time-to-market — exactamente o que usámos neste site institucional.',
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('pt-PT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
