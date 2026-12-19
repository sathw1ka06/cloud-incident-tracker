import cors from 'cors'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import issuesRouter from './routes/issues.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '../..')
const frontendDist = path.join(projectRoot, 'frontend', 'dist')

export const app = express()

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.get('/health', (req, res) => {
  res.json({ success: true, service: 'cloud-incident-task-tracker', timestamp: new Date().toISOString() })
})

app.use('/api/issues', issuesRouter)

app.use(express.static(frontendDist))
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path === '/health') return next()
  res.sendFile(path.join(frontendDist, 'index.html'), (error) => {
    if (error) next()
  })
})

app.use(notFound)
app.use(errorHandler)
