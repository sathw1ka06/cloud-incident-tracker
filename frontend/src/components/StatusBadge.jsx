import { CircleDot, Flag, Layers3 } from 'lucide-react'

const styles = {
  Open: 'badge-open',
  'In Progress': 'badge-progress',
  Resolved: 'badge-resolved',
  Low: 'badge-low',
  Medium: 'badge-medium',
  High: 'badge-high',
  Bug: 'badge-bug',
  Feature: 'badge-feature',
  'Cloud/DevOps': 'badge-cloud'
}

export function StatusBadge({ value, kind = 'status' }) {
  const Icon = kind === 'priority' ? Flag : kind === 'category' ? Layers3 : CircleDot
  return (
    <span className={`status-badge ${styles[value] || ''}`}>
      <Icon size={13} strokeWidth={2.2} />
      {value}
    </span>
  )
}
