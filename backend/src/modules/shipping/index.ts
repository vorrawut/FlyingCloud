import type { Application } from 'express'
import shippingRouter from './routes/shipping.js'

export function registerShippingModule(app: Application): void {
  app.use('/api/shipping', shippingRouter)
  console.log('✅ Shipping module registered')
}
