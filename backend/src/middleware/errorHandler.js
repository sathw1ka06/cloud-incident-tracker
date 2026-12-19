import mongoose from 'mongoose'

export function notFound(req, res) {
  res.status(404).json({ success: false, error: `Route not found: ${req.method} ${req.originalUrl}` })
}

export function errorHandler(error, req, res, next) {
  console.error(error)

  if (error instanceof mongoose.Error.ValidationError) {
    const message = Object.values(error.errors).map((item) => item.message).join('. ')
    return res.status(400).json({ success: false, error: message })
  }

  if (error.name === 'CastError' || error.code === 'BSONError') {
    return res.status(400).json({ success: false, error: 'Invalid issue ID.' })
  }

  if (error.statusCode) {
    return res.status(error.statusCode).json({ success: false, error: error.message })
  }

  return res.status(500).json({ success: false, error: 'Something went wrong on the server.' })
}
