import { useRef, useState, type FormEvent, type ReactNode } from 'react'

type Kind = 'contact' | 'project' | 'agency' | 'judge' | 'design' | 'newsletter'

const inbox = 'admin@designsworklife.com'
const subjects: Record<Kind, string> = {
  contact: 'General inquiry',
  project: 'Project brief',
  agency: 'Agency listing',
  judge: 'Jury application',
  design: 'Design submission',
  newsletter: 'Newsletter signup request',
}

export function SubmissionForm({ kind, children, label, compact = false }: {
  kind: Kind
  children: ReactNode
  label: string
  compact?: boolean
}) {
  const newsletter = kind === 'newsletter'
  const endpoint = (newsletter ? import.meta.env.VITE_NEWSLETTER_ENDPOINT : import.meta.env.VITE_FORM_ENDPOINT)?.trim()
  const enabled = endpoint?.startsWith('https://')
  const [message, setMessage] = useState('')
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
      const body = newsletter
        ? 'Please subscribe ' + fields.email + ' to the DesignsWorkLife newsletter.'
        : Object.entries(fields).filter(([, value]) => value).map(([key, value]) =>
            key[0].toUpperCase() + key.slice(1) + ': ' + value
          ).join('\r\n')
      const subject = '[DesignsWorkLife] ' + subjects[kind]
      const url = 'mailto:' + inbox + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
      setMessage(subject + '\n\n' + body)
      setState('draft')
      if (url.length <= 1900) window.location.href = url
      else setError('This message is too long for an email link. Copy the text below into your email app.')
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

  if (state === 'success') return <p role="status">{newsletter ? 'Signup request received.' : 'Your submission was received.'}</p>
  const sending = state === 'sending'
  return (
    <div className="submission">
      <form className={compact ? 'prefooter-form' : 'form'} onSubmit={submit} aria-busy={sending}
        onChange={() => { setError(''); if (!sending) setState('idle') }}>
        <fieldset disabled={sending}>{children}</fieldset>
        <button disabled={sending} className={compact ? 'prefooter-subscribe' : 'btn btn-primary'} type="submit">
          <span>{sending ? 'Sending…' : enabled ? label : 'Open email app'}</span>
        </button>
      </form>
      {!enabled && <p className="email-note">Review and send in your email app to <a href={'mailto:' + inbox}>{inbox}</a>.</p>}
      {error && <p role="alert">{error}</p>}
      {state === 'failed' && <p role="alert">We could not confirm receipt. Your entries are still here. Please try again later.</p>}
      {state === 'draft' && <p role="status">Nothing has been sent by the website. If your mail app did not open, copy this message:</p>}
      {state === 'draft' && !newsletter && <a download={'designsworklife-' + kind + '.txt'} href={'data:text/plain;charset=utf-8,' + encodeURIComponent(message)}>Download draft</a>}
      {state === 'draft' && <textarea aria-label="Email draft" rows={4} readOnly value={message} onFocus={event => event.target.select()} />}
    </div>
  )
}
