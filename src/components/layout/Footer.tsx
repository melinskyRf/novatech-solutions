import { Link } from 'react-router-dom'
import { company } from '@/data/company'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-slate-900/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-white">{company.name}</p>
            <p className="mt-2 text-sm text-slate-400">{company.tagline}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-cyan-300">
                  {company.email}
                </a>
              </li>
              <li>{company.phone}</li>
              <li>{company.address}</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Ligações</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/blog" className="text-slate-400 hover:text-cyan-300">
                  Blog
                </Link>
              </li>
              <li>
                <a href={company.social.linkedin} className="text-slate-400 hover:text-cyan-300" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={company.social.github} className="text-slate-400 hover:text-cyan-300" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © {year} {company.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
