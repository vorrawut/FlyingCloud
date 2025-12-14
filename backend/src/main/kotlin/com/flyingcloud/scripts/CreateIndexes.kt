package com.flyingcloud.scripts

import com.flyingcloud.config.database.connectDatabase
import com.flyingcloud.config.database.disconnectDatabase
import com.flyingcloud.config.database.getDatabase
import com.flyingcloud.config.database.createAllIndexes
import org.slf4j.LoggerFactory

private val logger = LoggerFactory.getLogger("CreateIndexes")

/**
 * Standalone script to create database indexes
 * 
 * Usage:
 *   ./gradlew createIndexes
 */
fun main() {
    try {
        logger.info("🌱 Starting index creation script...")
        connectDatabase()
        
        val db = getDatabase()
        createAllIndexes(db)
        
        logger.info("✅ Index creation completed successfully!")
    } catch (e: Exception) {
        logger.error("❌ Failed to create indexes", e)
        throw e
    } finally {
        disconnectDatabase()
    }
}

