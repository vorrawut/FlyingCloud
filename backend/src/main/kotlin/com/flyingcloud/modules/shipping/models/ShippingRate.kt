package com.flyingcloud.modules.shipping.models

import kotlinx.serialization.Serializable
import org.bson.codecs.pojo.annotations.BsonId
import org.bson.types.ObjectId

@Serializable
data class ShippingRate(
    @BsonId
    val id: String = ObjectId().toString(),
    val origin: String,
    val destination: String,
    val carrier: String,
    val serviceType: String,
    val weightRange: WeightRange,
    val priceTHB: Double,
    val estimatedDays: Int,
    val lastUpdated: Long = System.currentTimeMillis(),
    val companyId: String? = null
)

@Serializable
data class WeightRange(
    val min: Double,
    val max: Double
)

@Serializable
data class ShippingRateResponse(
    val carrier: String,
    val serviceType: String,
    val priceTHB: Double,
    val estimatedDays: Int,
    val weightRange: WeightRange
)

@Serializable
data class ShippingRatesSearchResponse(
    val rates: List<ShippingRateResponse>,
    val searchParams: SearchParams
)

@Serializable
data class SearchParams(
    val origin: String,
    val destination: String,
    val weight: Double
)

@Serializable
data class DestinationsResponse(
    val destinations: List<String>
)

@Serializable
data class OriginsResponse(
    val origins: List<String>
)
