import type { Application } from 'express'

import { registerCoreModule } from './modules/core/index.js'
import { registerShippingModule } from './modules/shipping/index.js'

type BackendModule = {
  id: string
  register: (app: Application) => void
}

const disabledModules = new Set(
  (process.env.DISABLED_MODULES || '')
    .split(',')
    .map((moduleId) => moduleId.trim())
    .filter(Boolean)
)

const modules: BackendModule[] = [
  { id: 'core', register: registerCoreModule }, // Core module is always registered first
  { id: 'shipping', register: registerShippingModule },
]

export function registerAllModules(app: Application): void {
  modules.forEach((module) => {
    if (!disabledModules.has(module.id)) {
      module.register(app)
    }
  })
}
