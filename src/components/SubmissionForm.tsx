import { useRef, useState, type FormEvent, type ReactNode } from 'react'

type Kind = 'contact' | 'project' | 'agency' | 'judge' | 'design' | 'newsletter'

export function SubmissionForm({ kind, children, label, compact = false }: {
  kind: Kind
  children: ReactNode
  label: string
  compact?: boolean
}) {
  const newsletter = kind === 'newsletter'
  const endpoint = (newsletter ? import.meta.env.VITE_NEWSLETTER_ENDPOINT : import.meta.env.VITE_FORM_ENDPOINT)?.trim()
  const enabled = endpoint?.startsWith('https://')
  const busy = useRef(false)
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'failed' | 'draft'>('idle')
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const fields = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, String(value).trim()]))
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')) {
      if (!fields[field.name]) {
        setError('Please complete all required fields.')
        field.focus()
        return
      }
    }
    setError('')
    if (!enabled) {
      if (newsletter) return
      const file = new Blob([JSON.stringify({ kind, fields }, null, 2)], { type: 'application/json' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(file)
      link.download = 'designsworklife-' + kind + '-draft.json'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
      setState('draft')
      return
    }
    busy.current = true
    setState('sending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST', credentials: 'omit', redirect: 'error',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, fields }),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || (await response.json()).ok !== true) throw new Error()
      setState('success')
    } catch {
      setState('failed')
    } finally {
      busy.current = false
    }
  }

  if (!enabled && newsletter) return <p role="status">Newsletter signup is currently unavailable.</p>
  if (state === 'success') return <p role="status">{newsletter ? 'Signup request received.' : 'Your submission was received.'}</p>
  const sending = state === 'sending'
  return (
    <div className="submission">
      {!enabled && <p className="draft-notice">Online submissions are unavailable. You can download a private copy to your device. Nothing will be sent.</p>}
      <form className={compact ? 'prefooter-form' : 'form'} onSubmit={submit} aria-busy={sending}
        onChange={() => { setError(''); if (!sending) setState('idle') }}>
        <fieldset disabled={sending}>{children}</fieldset>
        <button disabled={sending} className={compact ? 'prefooter-subscribe' : 'btn btn-primary'} type="submit">
          <span>{sending ? 'Sending…' : enabled ? label : 'Download draft'}</span>
        </button>
      </form>
      {error && <p role="alert">{error}</p>}
      {state === 'failed' && <p role="alert">We could not confirm receipt. Your entries are still here. Please try again later.</p>}
      {state === 'draft' && <p role="status">Download requested. This draft has not been submitted.</p>}
    </div>
  )
}
