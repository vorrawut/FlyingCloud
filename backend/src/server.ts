import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './modules/core/config/database.js'
import requestLogger from './modules/core/middleware/requestLogger.js'
import { registerAllModules } from './moduleRegistry.js'
import { getErrorMessage } from './modules/core/types/api.js'
import { logger } from './modules/core/utils/logger.js'

// Load environment variables
dotenv.config()

const app = express()
const PORT = parseInt(process.env.PORT || '3002', 10)

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3003',
    credentials: true,
  })
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(requestLogger)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'flying-cloud-backend' })
})

// Register all modules
registerAllModules(app)

// Global error handler
app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error('Unhandled error:', err)
  const statusCode = err && typeof err === 'object' && 'statusCode' in err ? (err.statusCode as number) : 500
  res.status(statusCode).json({
    error: getErrorMessage(err),
  })
})

// Start server
async function startServer() {
  try {
    await connectDB()
    app.listen(PORT, () => {
      logger.info(`Flying Cloud Backend running on port ${PORT}`)
    })
  } catch (error) {
    logger.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
