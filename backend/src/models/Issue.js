import mongoose from 'mongoose'

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title must be 120 characters or fewer']
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Description must be 1000 characters or fewer']
    },
    category: {
      type: String,
      enum: ['Bug', 'Feature', 'Cloud/DevOps'],
      default: 'Cloud/DevOps'
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium'
    },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved'],
      default: 'Open'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { versionKey: false }
)

export const Issue = mongoose.model('Issue', issueSchema)
export const ISSUE_CATEGORIES = ['Bug', 'Feature', 'Cloud/DevOps']
export const ISSUE_PRIORITIES = ['Low', 'Medium', 'High']
export const ISSUE_STATUSES = ['Open', 'In Progress', 'Resolved']
