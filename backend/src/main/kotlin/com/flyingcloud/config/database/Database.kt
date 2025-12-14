package com.flyingcloud.config.database

import com.mongodb.client.MongoClient
import com.mongodb.client.MongoClients
import com.mongodb.client.MongoDatabase
import org.slf4j.LoggerFactory

private val logger = LoggerFactory.getLogger("Database")

private var mongoClient: MongoClient? = null
private var database: MongoDatabase? = null

fun connectDatabase() {
    val mongoUri = System.getenv("MONGODB_URI")
        ?: "mongodb://admin:admin123@localhost:27017/flying_cloud?authSource=admin"
    
    try {
        mongoClient = MongoClients.create(mongoUri)
        database = mongoClient?.getDatabase("flying_cloud")
            ?: throw IllegalStateException("Failed to create MongoDB client")
        logger.info("✅ MongoDB connected successfully")
    } catch (e: Exception) {
        logger.error("❌ MongoDB connection error", e)
        throw e
    }
}

fun disconnectDatabase() {
    try {
        mongoClient?.close()
        mongoClient = null
        database = null
        logger.info("✅ MongoDB disconnected")
    } catch (e: Exception) {
        logger.error("❌ MongoDB disconnection error", e)
    }
}

fun getDatabase(): MongoDatabase {
    return database ?: throw IllegalStateException("Database not connected. Call connectDatabase() first.")
}

fun getMongoClient(): MongoClient {
    return mongoClient ?: throw IllegalStateException("MongoDB client not initialized. Call connectDatabase() first.")
}
