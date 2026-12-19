import express from 'express'
import mongoose from 'mongoose'
import {
  ISSUE_CATEGORIES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES
} from '../models/Issue.js'
import {
  createIssue,
  deleteIssue,
  isMongoEnabled,
  listIssues,
  updateIssue
} from '../store.js'

const router = express.Router()

function validateIssuePayload(payload, { partial = false } = {}) {
  const allowed = ['title', 'description', 'category', 'priority', 'status']
  const unknown = Object.keys(payload).filter((key) => !allowed.includes(key))
  if (unknown.length) throw Object.assign(new Error(`Unknown field: ${unknown[0]}`), { statusCode: 400 })

  if (!partial || payload.title !== undefined) {
    if (typeof payload.title !== 'string' || !payload.title.trim()) {
      throw Object.assign(new Error('Title is required.'), { statusCode: 400 })
    }
    if (payload.title.trim().length > 120) {
      throw Object.assign(new Error('Title must be 120 characters or fewer.'), { statusCode: 400 })
    }
  }

  if (payload.description !== undefined && typeof payload.description !== 'string') {
    throw Object.assign(new Error('Description must be text.'), { statusCode: 400 })
  }
  if (payload.description?.length > 1000) {
    throw Object.assign(new Error('Description must be 1000 characters or fewer.'), { statusCode: 400 })
  }
  if (payload.category !== undefined && !ISSUE_CATEGORIES.includes(payload.category)) {
    throw Object.assign(new Error('Invalid category.'), { statusCode: 400 })
  }
  if (payload.priority !== undefined && !ISSUE_PRIORITIES.includes(payload.priority)) {
    throw Object.assign(new Error('Invalid priority.'), { statusCode: 400 })
  }
  if (payload.status !== undefined && !ISSUE_STATUSES.includes(payload.status)) {
    throw Object.assign(new Error('Invalid status.'), { statusCode: 400 })
  }
}

function validateId(id) {
  if (isMongoEnabled() && !mongoose.isValidObjectId(id)) {
    throw Object.assign(new Error('Invalid issue ID.'), { statusCode: 400 })
  }
}

router.get('/', async (req, res, next) => {
  try {
    const { status, priority, search } = req.query
    if (status && !ISSUE_STATUSES.includes(status)) {
      throw Object.assign(new Error('Invalid status filter.'), { statusCode: 400 })
    }
    if (priority && !ISSUE_PRIORITIES.includes(priority)) {
      throw Object.assign(new Error('Invalid priority filter.'), { statusCode: 400 })
    }
    const issues = await listIssues({ status, priority, search })
    res.json({ success: true, data: issues })
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const payload = {
      title: req.body.title?.trim(),
      description: req.body.description?.trim() || '',
      category: req.body.category || 'Cloud/DevOps',
      priority: req.body.priority || 'Medium',
      status: req.body.status || 'Open'
    }
    validateIssuePayload(payload)
    const issue = await createIssue(payload)
    res.status(201).json({ success: true, data: issue })
  } catch (error) {
    next(error)
  }
})

router.patch('/:id', async (req, res, next) => {
  try {
    validateId(req.params.id)
    const payload = { ...req.body }
    if (payload.title !== undefined) payload.title = payload.title.trim()
    if (payload.description !== undefined) payload.description = payload.description.trim()
    validateIssuePayload(payload, { partial: true })
    const issue = await updateIssue(req.params.id, payload)
    if (!issue) return res.status(404).json({ success: false, error: 'Issue not found.' })
    res.json({ success: true, data: issue })
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    validateId(req.params.id)
    const issue = await deleteIssue(req.params.id)
    if (!issue) return res.status(404).json({ success: false, error: 'Issue not found.' })
    res.json({ success: true, data: issue })
  } catch (error) {
    next(error)
  }
})

export default router
