import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || (window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : '/api')
const client = axios.create({ baseURL: API_BASE, headers: { 'Content-Type': 'application/json' } })

const unwrap = (request) => request.then((response) => response.data.data)

export const issuesApi = {
  list: (params = {}) => unwrap(client.get('/issues', { params })),
  create: (payload) => unwrap(client.post('/issues', payload)),
  update: (id, payload) => unwrap(client.patch(`/issues/${id}`, payload)),
  remove: (id) => unwrap(client.delete(`/issues/${id}`))
}

export function getApiError(error) {
  return error?.response?.data?.error || error?.message || 'Unable to reach the Cloud Tracker API.'
}
