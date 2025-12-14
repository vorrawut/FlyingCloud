package com.flyingcloud.modules.shipping.routes

import com.flyingcloud.config.database.getDatabase
import com.flyingcloud.modules.shipping.models.*
import com.flyingcloud.modules.core.middleware.rateLimit
import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.request.*
import io.ktor.server.response.*
import io.ktor.server.routing.*
import org.bson.Document
import com.mongodb.client.model.Filters.*
import org.slf4j.LoggerFactory

private val logger = LoggerFactory.getLogger("ShippingRoutes")

fun Route.shippingRoutes() {
    route("/api/shipping") {
        /**
         * GET /api/shipping/rates
         * Search shipping rates
         * Query params: origin, destination, weight (kg)
         */
        get("/rates") {
            // Rate limiting
            if (!call.rateLimit()) {
                return@get
            }
            
            val origin = call.request.queryParameters["origin"]?.trim()?.take(100)
            val destination = call.request.queryParameters["destination"]?.trim()?.take(100)
            val weightStr = call.request.queryParameters["weight"]
            
            if (origin == null || destination == null || weightStr == null) {
                call.respond(
                    HttpStatusCode.BadRequest,
                    mapOf("error" to "Missing required parameters: origin, destination, weight")
                )
                return@get
            }
            
            val weight = weightStr.toDoubleOrNull()
            if (weight == null || weight <= 0) {
                call.respond(
                    HttpStatusCode.BadRequest,
                    mapOf("error" to "Weight must be a positive number")
                )
                return@get
            }
            
            try {
                val db = getDatabase()
                val collection = db.getCollection<Document>("shipping_rates")
                
                // Find rates matching origin, destination, and weight range
                val query = and(
                    eq("origin", origin.trim()),
                    eq("destination", destination.trim()),
                    lte("weightRange.min", weight),
                    gte("weightRange.max", weight)
                )
                
                val rates = collection.find(query)
                    .sort(Document("priceTHB", 1)) // Sort by price ascending
                    .limit(100) // Limit results for performance
                    .toList()
                    .mapNotNull { doc ->
                        try {
                            val weightRangeDoc = doc.get("weightRange", Document::class.java)
                            ShippingRateResponse(
                                carrier = doc.getString("carrier") ?: "",
                                serviceType = doc.getString("serviceType") ?: "",
                                priceTHB = doc.getDouble("priceTHB") ?: 0.0,
                                estimatedDays = doc.getInteger("estimatedDays") ?: 0,
                                weightRange = WeightRange(
                                    min = weightRangeDoc?.getDouble("min") ?: 0.0,
                                    max = weightRangeDoc?.getDouble("max") ?: 0.0
                                )
                            )
                        } catch (e: Exception) {
                            logger.warn("Failed to parse shipping rate document", e)
                            null
                        }
                    }
                
                call.respond(
                    ShippingRatesSearchResponse(
                        rates = rates,
                        searchParams = SearchParams(
                            origin = origin,
                            destination = destination,
                            weight = weight
                        )
                    )
                )
            } catch (e: Exception) {
                logger.error("Failed to fetch shipping rates", e)
                call.respond(
                    HttpStatusCode.InternalServerError,
                    mapOf("error" to (e.message ?: "Failed to fetch shipping rates"))
                )
            }
        }
        
        /**
         * GET /api/shipping/destinations
         * Get available destination countries
         */
        get("/destinations") {
            // Rate limiting
            if (!call.rateLimit()) {
                return@get
            }
            
            try {
                val db = getDatabase()
                val collection = db.getCollection<Document>("shipping_rates")
                
                val destinations = collection.distinct("destination", String::class.java)
                    .toList()
                    .sorted()
                
                call.respond(DestinationsResponse(destinations = destinations))
            } catch (e: Exception) {
                logger.error("Failed to fetch destinations", e)
                call.respond(
                    HttpStatusCode.InternalServerError,
                    mapOf("error" to (e.message ?: "Failed to fetch destinations"))
                )
            }
        }
        
        /**
         * GET /api/shipping/origins
         * Get available origin cities
         */
        get("/origins") {
            // Rate limiting
            if (!call.rateLimit()) {
                return@get
            }
            
            try {
                val db = getDatabase()
                val collection = db.getCollection<Document>("shipping_rates")
                
                val origins = collection.distinct("origin", String::class.java)
                    .toList()
                    .sorted()
                
                call.respond(OriginsResponse(origins = origins))
            } catch (e: Exception) {
                logger.error("Failed to fetch origins", e)
                call.respond(
                    HttpStatusCode.InternalServerError,
                    mapOf("error" to (e.message ?: "Failed to fetch origins"))
                )
            }
        }
    }
}
