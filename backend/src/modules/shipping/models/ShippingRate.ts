import mongoose, { Schema, Document } from 'mongoose'

export interface IShippingRate extends Document {
  origin: string
  destination: string
  carrier: string
  serviceType: string
  weightRange: {
    min: number
    max: number
  }
  priceTHB: number
  estimatedDays: number
  lastUpdated: Date
  companyId?: string
}

const ShippingRateSchema = new Schema<IShippingRate>(
  {
    origin: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    carrier: { type: String, required: true, trim: true },
    serviceType: { type: String, required: true, trim: true },
    weightRange: {
      min: { type: Number, required: true, min: 0 },
      max: { type: Number, required: true, min: 0 },
    },
    priceTHB: { type: Number, required: true, min: 0 },
    estimatedDays: { type: Number, required: true, min: 1 },
    lastUpdated: { type: Date, default: Date.now },
    companyId: { type: String, trim: true },
  },
  { timestamps: true, collection: 'shipping_rates' }
)

// Indexes
ShippingRateSchema.index({ origin: 1, destination: 1, carrier: 1 })
ShippingRateSchema.index({ 'weightRange.min': 1, 'weightRange.max': 1 })

export default mongoose.models.ShippingRate || mongoose.model<IShippingRate>('ShippingRate', ShippingRateSchema)
