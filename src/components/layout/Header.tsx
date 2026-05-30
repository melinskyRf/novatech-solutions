import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { company } from '@/data/company'

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Preços', href: '#precos' },
  { label: 'Contacto', href: '#contacto' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  function handleAnchor(href: string) {
    setOpen(false)
    if (isHome) {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate({ pathname: '/', hash: href.slice(1) })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-white"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-sm text-slate-950">
            NT
          </span>
          {company.name}
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleAnchor(link.href)}
              className="rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-cyan-300"
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/blog"
            className="rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-cyan-300"
          >
            Blog
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  onClick={() => handleAnchor(link.href)}
                  className="w-full rounded-lg px-3 py-2.5 text-left text-slate-300 hover:bg-slate-800 hover:text-cyan-300"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <Link
                to="/blog"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-slate-300 hover:bg-slate-800 hover:text-cyan-300"
              >
                Blog
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
