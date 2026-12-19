import mongoose from 'mongoose'
import { randomUUID } from 'node:crypto'
import { Issue } from './models/Issue.js'

let usingMongo = false
const memoryIssues = []

const seedIssues = [
  {
    title: 'Rotate expiring production API credentials',
    description: 'Coordinate the rotation window with the platform team and confirm all workloads pick up the new secret.',
    category: 'Cloud/DevOps',
    priority: 'High',
    status: 'In Progress'
  },
  {
    title: 'Add retry backoff to webhook consumer',
    description: 'Transient provider errors are currently retried too aggressively during an incident spike.',
    category: 'Bug',
    priority: 'Medium',
    status: 'Open'
  },
  {
    title: 'Document the new incident handoff flow',
    description: 'Capture owner, escalation, and resolution notes in the team runbook.',
    category: 'Feature',
    priority: 'Low',
    status: 'Resolved'
  }
]

function createMemoryIssue(values) {
  return {
    _id: randomUUID(),
    ...values,
    description: values.description || '',
    category: values.category || 'Cloud/DevOps',
    priority: values.priority || 'Medium',
    status: values.status || 'Open',
    createdAt: new Date().toISOString()
  }
}

export async function connectStore(uri) {
  if (!uri) {
    seedIssues.forEach((issue) => memoryIssues.push(createMemoryIssue(issue)))
    return { connected: false, mode: 'memory' }
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 1500 })
    usingMongo = true
    return { connected: true, mode: 'mongo' }
  } catch (error) {
    console.warn(`MongoDB unavailable (${error.message}). Using in-memory preview data.`)
    seedIssues.forEach((issue) => memoryIssues.push(createMemoryIssue(issue)))
    return { connected: false, mode: 'memory' }
  }
}

export function isMongoEnabled() {
  return usingMongo && mongoose.connection.readyState === 1
}

export async function listIssues({ status, priority, search }) {
  if (isMongoEnabled()) {
    const query = {}
    if (status) query.status = status
    if (priority) query.priority = priority
    if (search) {
      const expression = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
      query.$or = [{ title: expression }, { description: expression }]
    }
    return Issue.find(query).sort({ createdAt: -1 }).lean()
  }

  const term = search?.toLowerCase().trim()
  return memoryIssues
    .filter((issue) => !status || issue.status === status)
    .filter((issue) => !priority || issue.priority === priority)
    .filter((issue) => !term || `${issue.title} ${issue.description}`.toLowerCase().includes(term))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export async function createIssue(values) {
  if (isMongoEnabled()) return (await Issue.create(values)).toObject()
  const issue = createMemoryIssue(values)
  memoryIssues.unshift(issue)
  return issue
}

export async function updateIssue(id, values) {
  if (isMongoEnabled()) {
    return Issue.findByIdAndUpdate(id, values, { new: true, runValidators: true }).lean()
  }
  const index = memoryIssues.findIndex((issue) => issue._id === id)
  if (index === -1) return null
  memoryIssues[index] = { ...memoryIssues[index], ...values }
  return memoryIssues[index]
}

export async function deleteIssue(id) {
  if (isMongoEnabled()) return Issue.findByIdAndDelete(id).lean()
  const index = memoryIssues.findIndex((issue) => issue._id === id)
  if (index === -1) return null
  return memoryIssues.splice(index, 1)[0]
}
