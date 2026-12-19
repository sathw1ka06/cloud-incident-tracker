import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  Cloud,
  Clock3,
  Filter,
  LoaderCircle,
  Menu,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  X
} from 'lucide-react'
import { IssueModal } from './components/IssueModal'
import { StatusBadge } from './components/StatusBadge'
import { getApiError, issuesApi } from './services/api'

const statusOrder = ['Open', 'In Progress', 'Resolved']
const emptyFilters = { status: '', priority: '', search: '' }

function formatDate(value) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value))
}

function SummaryCard({ label, value, note, icon: Icon, tone }) {
  return (
    <article className={`summary-card ${tone}`}>
      <div className="summary-topline"><span className="summary-icon"><Icon size={17} /></span><span className="summary-note">{note}</span></div>
      <div className="summary-value">{value}</div>
      <div className="summary-label">{label}</div>
      <div className="summary-spark"><span /><span /><span /><span /><span /></div>
    </article>
  )
}

function EmptyState({ filtered, onAdd }) {
  return (
    <div className="empty-state">
      <div className="empty-orbit"><CircleDot size={28} /></div>
      <h3>{filtered ? 'No issues match this view' : 'Your operational surface is clear'}</h3>
      <p>{filtered ? 'Try loosening the filters or search for a different signal.' : 'Add the next issue when it arrives and keep the resolution path visible.'}</p>
      {!filtered && <button className="button primary" onClick={onAdd}><Plus size={17} /> Add first issue</button>}
    </div>
  )
}

export default function App() {
  const [issues, setIssues] = useState([])
  const [filters, setFilters] = useState(emptyFilters)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [modalIssue, setModalIssue] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState('')
  const [updatingId, setUpdatingId] = useState('')
  const [toast, setToast] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const loadIssues = useCallback(async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true)
    else setLoading(true)
    setError('')
    try {
      const data = await issuesApi.list(filters)
      setIssues(data)
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [filters])

  useEffect(() => {
    const timer = window.setTimeout(() => loadIssues(), filters.search ? 250 : 0)
    return () => window.clearTimeout(timer)
  }, [loadIssues, filters.search, filters.status, filters.priority])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const totals = useMemo(() => ({
    total: issues.length,
    open: issues.filter((issue) => issue.status === 'Open').length,
    progress: issues.filter((issue) => issue.status === 'In Progress').length,
    resolved: issues.filter((issue) => issue.status === 'Resolved').length
  }), [issues])

  const updateFilter = (name, value) => setFilters((current) => ({ ...current, [name]: value }))

  const openCreate = () => { setModalIssue(null); setModalOpen(true) }
  const openEdit = (issue) => { setModalIssue(issue); setModalOpen(true) }

  const saveIssue = async (payload) => {
    setSaving(true)
    setError('')
    try {
      if (modalIssue) {
        const updated = await issuesApi.update(modalIssue._id, payload)
        setIssues((current) => current.map((issue) => issue._id === updated._id ? updated : issue))
        setToast('Issue updated. The queue is in sync.')
      } else {
        const created = await issuesApi.create(payload)
        setIssues((current) => [created, ...current])
        setToast('Issue added to the queue.')
      }
      setModalOpen(false)
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setSaving(false)
    }
  }

  const changeStatus = async (issue, status) => {
    if (status === issue.status) return
    setUpdatingId(issue._id)
    setError('')
    try {
      const updated = await issuesApi.update(issue._id, { status })
      setIssues((current) => current.map((item) => item._id === updated._id ? updated : item))
      setToast(`Moved to ${status}.`)
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setUpdatingId('')
    }
  }

  const deleteIssue = async (issue) => {
    if (!window.confirm(`Delete “${issue.title}”? This action cannot be undone.`)) return
    setDeletingId(issue._id)
    setError('')
    try {
      await issuesApi.remove(issue._id)
      setIssues((current) => current.filter((item) => item._id !== issue._id))
      setToast('Issue removed from the queue.')
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setDeletingId('')
    }
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><span /><span /><span /><span /></div>
          <div><strong>cloud<span>track</span></strong><small>OPS / 24</small></div>
        </div>
        <nav className="sidebar-nav">
          <p className="nav-label">Workspace</p>
          <button className="nav-item active"><Activity size={18} /> Incident queue <span className="nav-count">{totals.total}</span></button>
          <button className="nav-item"><ShieldCheck size={18} /> Resolved history</button>
          <button className="nav-item"><Clock3 size={18} /> Activity log</button>
          <p className="nav-label nav-label-spaced">Views</p>
          <button className="nav-item"><CircleDot size={18} /> Open issues <span className="nav-count subtle">{totals.open}</span></button>
          <button className="nav-item"><AlertCircle size={18} /> Needs attention <span className="nav-count amber">{issues.filter((issue) => issue.priority === 'High').length}</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="uptime-card"><div className="uptime-head"><span className="pulse-dot" /> System posture <span className="posture">Healthy</span></div><strong>99.98%</strong><p>workspace availability</p></div>
          <div className="user-row"><div className="avatar">SS</div><div><strong>Sri Sathwika</strong><span>Workspace owner</span></div><ChevronDown size={16} /></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setSidebarOpen((open) => !open)} aria-label="Toggle navigation"><Menu size={21} /></button>
          <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>Incident queue</strong></div>
          <div className="topbar-actions"><span className="live-status"><i /> Live sync</span><div className="topbar-avatar">SS</div></div>
        </header>

        <div className="content-wrap">
          <section className="hero-row">
            <div><p className="eyebrow"><span className="eyebrow-dot" /> Command center</p><h1>Keep the queue moving.</h1><p className="hero-copy">A focused surface for turning cloud noise into resolved work.</p></div>
            <button className="button primary add-button" onClick={openCreate}><Plus size={18} /> Add issue <span className="shortcut">N</span></button>
          </section>

          {error && <div className="error-banner"><AlertCircle size={18} /><span>{error}</span><button onClick={() => setError('')} aria-label="Dismiss error"><X size={17} /></button></div>}

          <section className="summary-grid">
            <SummaryCard label="Total issues" value={totals.total} note="All signals" icon={Layers3Icon} tone="total" />
            <SummaryCard label="Open" value={totals.open} note="Needs triage" icon={CircleDot} tone="open" />
            <SummaryCard label="In progress" value={totals.progress} note="Being worked" icon={Activity} tone="progress" />
            <SummaryCard label="Resolved" value={totals.resolved} note="Closed out" icon={CheckCircle2} tone="resolved" />
          </section>

          <section className="workbench-panel">
            <div className="workbench-header"><div><p className="eyebrow">Operational view</p><h2>Issue queue <span>{issues.length}</span></h2></div><button className="refresh-button" onClick={() => loadIssues(true)} disabled={refreshing}>{refreshing ? <LoaderCircle className="spin" size={16} /> : <RefreshCw size={16} />} Refresh</button></div>
            <div className="filters-row">
              <div className="search-wrap"><Search size={18} /><input value={filters.search} onChange={(event) => updateFilter('search', event.target.value)} placeholder="Search title or description…" /></div>
              <div className="filter-control"><Filter size={16} /><select aria-label="Filter by status" value={filters.status} onChange={(event) => updateFilter('status', event.target.value)}><option value="">All statuses</option>{statusOrder.map((status) => <option key={status}>{status}</option>)}</select><ChevronDown size={15} /></div>
              <div className="filter-control"><select aria-label="Filter by priority" value={filters.priority} onChange={(event) => updateFilter('priority', event.target.value)}><option value="">All priorities</option><option>High</option><option>Medium</option><option>Low</option></select><ChevronDown size={15} /></div>
              {(filters.search || filters.status || filters.priority) && <button className="clear-filters" onClick={() => setFilters(emptyFilters)}>Clear filters</button>}
            </div>
            <div className="issue-table-head"><span>Issue</span><span>Category</span><span>Priority</span><span>Status</span><span>Created</span><span /></div>
            {loading ? <div className="loading-state"><LoaderCircle className="spin" size={24} /><span>Syncing the incident queue…</span></div> : issues.length === 0 ? <EmptyState filtered={Boolean(filters.search || filters.status || filters.priority)} onAdd={openCreate} /> : <div className="issue-list">
              {issues.map((issue) => <article className="issue-row" key={issue._id}>
                <div className="issue-main"><div className="issue-title-line"><span className={`severity-dot ${issue.priority.toLowerCase()}`} /><h3>{issue.title}</h3></div><p>{issue.description || 'No context added yet.'}</p><span className="issue-id">ID · {issue._id.slice(0, 8).toUpperCase()}</span></div>
                <div className="issue-category"><StatusBadge value={issue.category} kind="category" /></div>
                <div><StatusBadge value={issue.priority} kind="priority" /></div>
                <div className="status-select-wrap"><select value={issue.status} onChange={(event) => changeStatus(issue, event.target.value)} disabled={updatingId === issue._id} aria-label={`Change status for ${issue.title}`}>{statusOrder.map((status) => <option key={status}>{status}</option>)}</select>{updatingId === issue._id ? <LoaderCircle className="status-spinner spin" size={14} /> : <ChevronDown className="select-chevron" size={14} />}</div>
                <time>{formatDate(issue.createdAt)}</time>
                <div className="row-actions"><button onClick={() => openEdit(issue)} aria-label={`Edit ${issue.title}`}><Pencil size={16} /></button><button className="danger" onClick={() => deleteIssue(issue)} disabled={deletingId === issue._id} aria-label={`Delete ${issue.title}`}>{deletingId === issue._id ? <LoaderCircle className="spin" size={16} /> : <Trash2 size={16} />}</button></div>
              </article>)}
            </div>}
            <div className="table-footer"><span><span className="footer-dot" /> Data refreshes from the API as you work</span><span>{issues.length} visible {issues.length === 1 ? 'issue' : 'issues'}</span></div>
          </section>
        </div>
      </main>
      {modalOpen && <IssueModal issue={modalIssue} saving={saving} onClose={() => !saving && setModalOpen(false)} onSubmit={saveIssue} />}
      {toast && <div className="toast"><CheckCircle2 size={17} /> {toast}</div>}
    </div>
  )
}

function Layers3Icon(props) {
  return <Cloud {...props} />
}
