package com.flyingcloud.utils

import org.slf4j.LoggerFactory

private val logger = LoggerFactory.getLogger("EnvValidator")

/**
 * Validates required environment variables
 */
object EnvValidator {
    fun validate(): Boolean {
        val requiredVars = listOf(
            "MONGODB_URI" to "MongoDB connection string",
            "PORT" to "Server port"
        )
        
        val missing = mutableListOf<String>()
        
        requiredVars.forEach { (varName, description) ->
            val value = System.getenv(varName)
            if (value.isNullOrBlank()) {
                missing.add("$varName ($description)")
            }
        }
        
        if (missing.isNotEmpty()) {
            logger.error("Missing required environment variables:")
            missing.forEach { logger.error("  - $it") }
            return false
        }
        
        // Validate MongoDB URI format
        val mongoUri = System.getenv("MONGODB_URI")
        if (mongoUri != null && !mongoUri.startsWith("mongodb://") && !mongoUri.startsWith("mongodb+srv://")) {
            logger.warn("MONGODB_URI doesn't appear to be a valid MongoDB connection string")
        }
        
        // Validate PORT is a number
        val port = System.getenv("PORT")
        if (port != null) {
            try {
                val portNum = port.toInt()
                if (portNum < 1 || portNum > 65535) {
                    logger.error("PORT must be between 1 and 65535")
                    return false
                }
            } catch (e: NumberFormatException) {
                logger.error("PORT must be a valid number")
                return false
            }
        }
        
        logger.info("✅ Environment variables validated successfully")
        return true
    }
}
