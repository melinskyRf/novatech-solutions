import { useState, type FormEvent } from 'react'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/SiteButton'
import { company } from '@/data/company'

interface FormData {
  name: string
  email: string
  company: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'O nome é obrigatório.'
  if (!data.email.trim()) {
    errors.email = 'O email é obrigatório.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Introduza um email válido.'
  }
  if (!data.message.trim()) errors.message = 'A mensagem é obrigatória.'
  return errors
}

export function Contact() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', company: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  function handleChange(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const validation = validate(form)
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }

    setSending(true)
    setTimeout(() => {
      console.info('[Contacto simulado]', form)
      setSending(false)
      setSubmitted(true)
      setForm({ name: '', email: '', company: '', message: '' })
    }, 800)
  }

  return (
    <Section
      id="contacto"
      title="Contacte-nos"
      subtitle="Conte-nos sobre o seu projecto. Respondemos em até 24 horas úteis."
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6 text-slate-300">
          <p>
            Prefere falar directamente? Estamos disponíveis de segunda a sexta, das 9h às 18h.
          </p>
          <ul className="space-y-4">
            <li>
              <span className="block text-sm text-slate-500">Email</span>
              <a href={`mailto:${company.email}`} className="text-cyan-400 hover:underline">
                {company.email}
              </a>
            </li>
            <li>
              <span className="block text-sm text-slate-500">Telefone</span>
              {company.phone}
            </li>
            <li>
              <span className="block text-sm text-slate-500">Morada</span>
              {company.address}
            </li>
          </ul>
        </div>

        <div>
          {submitted ? (
            <div
              role="status"
              className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-8 text-center"
            >
              <p className="text-2xl">✓</p>
              <p className="mt-4 text-lg font-semibold text-white">Mensagem enviada!</p>
              <p className="mt-2 text-slate-400">
                Obrigado pelo contacto. A nossa equipa irá responder em breve.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm text-cyan-400 hover:underline"
              >
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Nome *
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Empresa
                </label>
                <input
                  id="company"
                  type="text"
                  value={form.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  className="w-full resize-y rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full sm:w-auto" disabled={sending}>
                {sending ? 'A enviar…' : 'Enviar mensagem'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </Section>
  )
}
