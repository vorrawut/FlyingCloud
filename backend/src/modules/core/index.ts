import type { Application } from 'express'

export function registerCoreModule(app: Application): void {
  // Core module provides database connection and middleware
  // Routes are registered in server.ts
  console.log('✅ Core module registered')
}
