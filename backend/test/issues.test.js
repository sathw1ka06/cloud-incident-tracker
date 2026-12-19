import test from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import { app } from '../src/app.js'
import { connectStore } from '../src/store.js'

await connectStore()

test('GET /health returns a healthy service response', async () => {
  const response = await request(app).get('/health')
  assert.equal(response.status, 200)
  assert.equal(response.body.success, true)
})

test('POST /api/issues rejects a missing title', async () => {
  const response = await request(app).post('/api/issues').send({ description: 'No title' })
  assert.equal(response.status, 400)
  assert.equal(response.body.success, false)
  assert.match(response.body.error, /title/i)
})

test('POST, PATCH, and DELETE issue flow returns observable state changes', async () => {
  const created = await request(app).post('/api/issues').send({
    title: 'Test incident',
    description: 'Validate the status transition',
    category: 'Bug',
    priority: 'High'
  })
  assert.equal(created.status, 201)
  const id = created.body.data._id

  const updated = await request(app).patch(`/api/issues/${id}`).send({ status: 'Resolved' })
  assert.equal(updated.status, 200)
  assert.equal(updated.body.data.status, 'Resolved')

  const removed = await request(app).delete(`/api/issues/${id}`)
  assert.equal(removed.status, 200)
  assert.equal(removed.body.data._id, id)
})
