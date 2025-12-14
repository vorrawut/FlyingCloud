import express, { Request, Response } from 'express'
import ShippingRate from '../models/ShippingRate.js'
import { getErrorMessage } from '../../core/types/api.js'
import { logger } from '../../core/utils/logger.js'

const router = express.Router()

/**
 * GET /api/shipping/rates
 * Search shipping rates
 * Query params: origin, destination, weight (kg)
 */
router.get('/rates', async (req: Request, res: Response) => {
  try {
    const { origin, destination, weight } = req.query

    if (!origin || !destination || !weight) {
      return res.status(400).json({
        error: 'Missing required parameters: origin, destination, weight',
      })
    }

    const weightNum = parseFloat(weight as string)
    if (isNaN(weightNum) || weightNum <= 0) {
      return res.status(400).json({
        error: 'Weight must be a positive number',
      })
    }

    // Find rates matching origin, destination, and weight range
    const rates = await ShippingRate.find({
      origin: (origin as string).trim(),
      destination: (destination as string).trim(),
      'weightRange.min': { $lte: weightNum },
      'weightRange.max': { $gte: weightNum },
    }).sort({ priceTHB: 1 }) // Sort by price ascending

    res.json({
      rates: rates.map((rate) => ({
        carrier: rate.carrier,
        serviceType: rate.serviceType,
        priceTHB: rate.priceTHB,
        estimatedDays: rate.estimatedDays,
        weightRange: rate.weightRange,
      })),
      searchParams: {
        origin,
        destination,
        weight: weightNum,
      },
    })
  } catch (error: unknown) {
    logger.error('Failed to fetch shipping rates:', error)
    res.status(500).json({
      error: getErrorMessage(error as Error),
    })
  }
})

/**
 * GET /api/shipping/destinations
 * Get available destination countries
 */
router.get('/destinations', async (req: Request, res: Response) => {
  try {
    const destinations = await ShippingRate.distinct('destination')
    res.json({ destinations: destinations.sort() })
  } catch (error: unknown) {
    logger.error('Failed to fetch destinations:', error)
    res.status(500).json({
      error: getErrorMessage(error as Error),
    })
  }
})

/**
 * GET /api/shipping/origins
 * Get available origin cities
 */
router.get('/origins', async (req: Request, res: Response) => {
  try {
    const origins = await ShippingRate.distinct('origin')
    res.json({ origins: origins.sort() })
  } catch (error: unknown) {
    logger.error('Failed to fetch origins:', error)
    res.status(500).json({
      error: getErrorMessage(error as Error),
    })
  }
})

export default router
