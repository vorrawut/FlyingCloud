import mongoose from 'mongoose'
import { getErrorMessage, CaughtError } from '../types/api.js'

/**
 * Connect to MongoDB
 */
export async function connectDB(): Promise<void> {
  if (mongoose.connection.readyState === 1) {
    console.log('✅ MongoDB already connected')
    return
  }

  const mongoUri = process.env.MONGODB_URI || 'mongodb://admin:admin123@localhost:27017/flying_cloud?authSource=admin'

  try {
    await mongoose.connect(mongoUri)
    console.log('✅ MongoDB connected successfully')
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? getErrorMessage(error as CaughtError) : 'Unknown error'
    console.error('❌ MongoDB connection error:', errorMessage)
    throw error
  }
}

export async function disconnectDB(): Promise<void> {
  try {
    await mongoose.disconnect()
    console.log('✅ MongoDB disconnected')
  } catch (error: unknown) {
    console.error('❌ MongoDB disconnection error:', error)
  }
}
