package com.flyingcloud.config.database

import com.mongodb.client.MongoDatabase
import org.bson.Document
import org.slf4j.LoggerFactory

private val logger = LoggerFactory.getLogger("DatabaseIndexes")

/**
 * Creates indexes for shipping_rates collection
 * 
 * Indexes:
 * - Compound index on (origin, destination) for route queries
 * - Index on priceTHB for sorting
 * - Index on carrier for filtering
 */
fun createShippingRatesIndexes(database: MongoDatabase) {
    try {
        val collection = database.getCollection<Document>("shipping_rates")
        
        // Compound index for origin + destination queries (most common query pattern)
        collection.createIndex(
            Document("origin", 1).append("destination", 1)
        )
        logger.info("✅ Created index on (origin, destination)")
        
        // Index on priceTHB for sorting
        collection.createIndex(Document("priceTHB", 1))
        logger.info("✅ Created index on priceTHB")
        
        // Index on carrier for filtering
        collection.createIndex(Document("carrier", 1))
        logger.info("✅ Created index on carrier")
        
        // Index on serviceType for filtering
        collection.createIndex(Document("serviceType", 1))
        logger.info("✅ Created index on serviceType")
        
        // Compound index for origin + destination + priceTHB (for sorted queries)
        collection.createIndex(
            Document("origin", 1)
                .append("destination", 1)
                .append("priceTHB", 1)
        )
        logger.info("✅ Created compound index on (origin, destination, priceTHB)")
        
        logger.info("✅ All shipping_rates indexes created successfully")
    } catch (e: Exception) {
        logger.error("❌ Failed to create indexes", e)
        throw e
    }
}

/**
 * Creates all database indexes
 */
fun createAllIndexes(database: MongoDatabase) {
    logger.info("Creating database indexes...")
    createShippingRatesIndexes(database)
    logger.info("✅ All database indexes created")
}

