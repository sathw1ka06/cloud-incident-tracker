import 'dotenv/config'
import { app } from './app.js'
import { connectStore } from './store.js'

const port = Number(process.env.PORT) || 5000
const mongoUri = process.env.MONGO_URI

const start = async () => {
  const store = await connectStore(mongoUri)
  app.listen(port, '0.0.0.0', () => {
    console.log(`Cloud Tracker API listening on port ${port} (${store.mode} persistence)`)
  })
}

start().catch((error) => {
  console.error('Unable to start Cloud Tracker API', error)
  process.exit(1)
})
