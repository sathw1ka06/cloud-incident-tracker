import { useEffect, useState } from 'react'
import { LoaderCircle, X } from 'lucide-react'

const initialForm = {
  title: '',
  description: '',
  category: 'Cloud/DevOps',
  priority: 'Medium',
  status: 'Open'
}

export function IssueModal({ issue, saving, onClose, onSubmit }) {
  const [form, setForm] = useState(initialForm)
  const [validationError, setValidationError] = useState('')

  useEffect(() => {
    setForm(issue ? {
      title: issue.title || '',
      description: issue.description || '',
      category: issue.category || 'Cloud/DevOps',
      priority: issue.priority || 'Medium',
      status: issue.status || 'Open'
    } : initialForm)
    setValidationError('')
  }, [issue])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!form.title.trim()) return setValidationError('Add a short title so the team can identify this issue.')
    if (form.title.trim().length > 120) return setValidationError('Keep the title to 120 characters or fewer.')
    if (form.description.length > 1000) return setValidationError('Keep the description to 1000 characters or fewer.')
    setValidationError('')
    await onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="issue-modal-title">
        <div className="modal-header">
          <div>
            <p className="eyebrow">Issue workspace</p>
            <h2 id="issue-modal-title">{issue ? 'Edit issue' : 'Add an issue'}</h2>
            <p className="modal-subtitle">Capture the signal now. Keep the resolution path visible.</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close modal"><X size={20} /></button>
        </div>
        {validationError && <div className="inline-error"><span>!</span>{validationError}</div>}
        <form onSubmit={submit} className="issue-form">
          <label className="form-field full-width">
            <span>Issue title <b>*</b></span>
            <input name="title" value={form.title} onChange={updateField} placeholder="e.g. API latency above threshold" maxLength={120} autoFocus />
            <small>{form.title.length}/120</small>
          </label>
          <label className="form-field full-width">
            <span>Description</span>
            <textarea name="description" value={form.description} onChange={updateField} placeholder="Add context, impact, or the next useful action…" maxLength={1000} rows={4} />
            <small>{form.description.length}/1000</small>
          </label>
          <label className="form-field">
            <span>Category</span>
            <select name="category" value={form.category} onChange={updateField}>
              <option>Cloud/DevOps</option><option>Bug</option><option>Feature</option>
            </select>
          </label>
          <label className="form-field">
            <span>Priority</span>
            <select name="priority" value={form.priority} onChange={updateField}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
          </label>
          {issue && <label className="form-field full-width">
            <span>Status</span>
            <select name="status" value={form.status} onChange={updateField}>
              <option>Open</option><option>In Progress</option><option>Resolved</option>
            </select>
          </label>}
          <div className="modal-actions full-width">
            <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="button primary" disabled={saving}>
              {saving && <LoaderCircle className="spin" size={17} />}
              {saving ? 'Saving…' : issue ? 'Save changes' : 'Create issue'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
