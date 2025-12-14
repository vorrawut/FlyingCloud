package com.flyingcloud.scripts

import com.flyingcloud.config.database.connectDatabase
import com.flyingcloud.config.database.disconnectDatabase
import com.flyingcloud.config.database.getDatabase
import com.flyingcloud.config.database.createShippingRatesIndexes
import org.bson.Document
import org.slf4j.LoggerFactory

private val logger = LoggerFactory.getLogger("SeedShippingRates")

/**
 * Seed initial shipping rate data for Flying Cloud
 * 
 * This script populates the database with sample shipping rates
 * for routes from Thailand to: SG, Malaysia, China, Japan, Taiwan, Hong Kong, Indonesia
 */
fun main() {
    try {
        logger.info("🌱 Starting seed script...")
        connectDatabase()
        
        val db = getDatabase()
        val collection = db.getCollection<Document>("shipping_rates")
        
        // Clear existing data (optional - comment out if you want to keep existing data)
        logger.info("Clearing existing shipping rates...")
        collection.deleteMany(Document())
        
        // Sample shipping rates data - Comprehensive seed data for MVP
        val shippingRates = listOf(
            // Bangkok to Singapore - Multiple options
            createRate("Bangkok", "Singapore", "DHL Express", "Express", 0.1, 5.0, 850.0, 2),
            createRate("Bangkok", "Singapore", "DHL Express", "Express", 5.1, 10.0, 1200.0, 2),
            createRate("Bangkok", "Singapore", "DHL Express", "Express", 10.1, 20.0, 1800.0, 2),
            createRate("Bangkok", "Singapore", "Thai Post EMS", "Standard", 0.1, 5.0, 450.0, 5),
            createRate("Bangkok", "Singapore", "Thai Post EMS", "Standard", 5.1, 10.0, 650.0, 5),
            createRate("Bangkok", "Singapore", "Thai Post EMS", "Standard", 10.1, 20.0, 950.0, 5),
            createRate("Bangkok", "Singapore", "FedEx", "Express", 0.1, 5.0, 950.0, 3),
            createRate("Bangkok", "Singapore", "FedEx", "Express", 5.1, 10.0, 1300.0, 3),
            createRate("Bangkok", "Singapore", "FedEx", "Economy", 5.1, 10.0, 750.0, 7),
            createRate("Bangkok", "Singapore", "UPS", "Express", 0.1, 5.0, 980.0, 3),
            createRate("Bangkok", "Singapore", "UPS", "Standard", 0.1, 5.0, 680.0, 6),
            
            // Bangkok to Malaysia - Multiple options
            createRate("Bangkok", "Malaysia", "DHL Express", "Express", 0.1, 5.0, 780.0, 3),
            createRate("Bangkok", "Malaysia", "DHL Express", "Express", 5.1, 10.0, 1100.0, 3),
            createRate("Bangkok", "Malaysia", "Thai Post EMS", "Standard", 0.1, 5.0, 420.0, 6),
            createRate("Bangkok", "Malaysia", "Thai Post EMS", "Standard", 5.1, 10.0, 600.0, 6),
            createRate("Bangkok", "Malaysia", "Kerry Express", "Economy", 0.1, 5.0, 350.0, 8),
            createRate("Bangkok", "Malaysia", "Kerry Express", "Economy", 5.1, 10.0, 500.0, 8),
            createRate("Bangkok", "Malaysia", "FedEx", "Express", 0.1, 5.0, 820.0, 3),
            createRate("Bangkok", "Malaysia", "UPS", "Standard", 0.1, 5.0, 580.0, 7),
            
            // Bangkok to China - Multiple options
            createRate("Bangkok", "China", "DHL Express", "Express", 0.1, 5.0, 1200.0, 4),
            createRate("Bangkok", "China", "DHL Express", "Express", 5.1, 10.0, 1800.0, 4),
            createRate("Bangkok", "China", "FedEx", "Express", 0.1, 5.0, 1300.0, 5),
            createRate("Bangkok", "China", "FedEx", "Express", 5.1, 10.0, 1900.0, 5),
            createRate("Bangkok", "China", "Thai Post EMS", "Standard", 0.1, 5.0, 650.0, 10),
            createRate("Bangkok", "China", "Thai Post EMS", "Standard", 5.1, 10.0, 950.0, 10),
            createRate("Bangkok", "China", "UPS", "Express", 0.1, 5.0, 1250.0, 4),
            createRate("Bangkok", "China", "UPS", "Standard", 0.1, 5.0, 700.0, 12),
            
            // Bangkok to Japan - Multiple options
            createRate("Bangkok", "Japan", "DHL Express", "Express", 0.1, 5.0, 1500.0, 3),
            createRate("Bangkok", "Japan", "DHL Express", "Express", 5.1, 10.0, 2200.0, 3),
            createRate("Bangkok", "Japan", "FedEx", "Express", 0.1, 5.0, 1600.0, 4),
            createRate("Bangkok", "Japan", "FedEx", "Express", 5.1, 10.0, 2300.0, 4),
            createRate("Bangkok", "Japan", "Thai Post EMS", "Standard", 0.1, 5.0, 850.0, 12),
            createRate("Bangkok", "Japan", "Thai Post EMS", "Standard", 5.1, 10.0, 1200.0, 12),
            createRate("Bangkok", "Japan", "UPS", "Express", 0.1, 5.0, 1550.0, 3),
            createRate("Bangkok", "Japan", "UPS", "Standard", 0.1, 5.0, 900.0, 14),
            
            // Bangkok to Taiwan - Multiple options
            createRate("Bangkok", "Taiwan", "DHL Express", "Express", 0.1, 5.0, 1100.0, 3),
            createRate("Bangkok", "Taiwan", "DHL Express", "Express", 5.1, 10.0, 1600.0, 3),
            createRate("Bangkok", "Taiwan", "FedEx", "Express", 0.1, 5.0, 1200.0, 4),
            createRate("Bangkok", "Taiwan", "FedEx", "Express", 5.1, 10.0, 1700.0, 4),
            createRate("Bangkok", "Taiwan", "Thai Post EMS", "Standard", 0.1, 5.0, 600.0, 8),
            createRate("Bangkok", "Taiwan", "Thai Post EMS", "Standard", 5.1, 10.0, 850.0, 8),
            createRate("Bangkok", "Taiwan", "UPS", "Express", 0.1, 5.0, 1150.0, 3),
            createRate("Bangkok", "Taiwan", "UPS", "Standard", 0.1, 5.0, 650.0, 9),
            
            // Bangkok to Hong Kong - Multiple options
            createRate("Bangkok", "Hong Kong", "DHL Express", "Express", 0.1, 5.0, 900.0, 2),
            createRate("Bangkok", "Hong Kong", "DHL Express", "Express", 5.1, 10.0, 1300.0, 2),
            createRate("Bangkok", "Hong Kong", "FedEx", "Express", 0.1, 5.0, 1000.0, 3),
            createRate("Bangkok", "Hong Kong", "FedEx", "Express", 5.1, 10.0, 1400.0, 3),
            createRate("Bangkok", "Hong Kong", "Thai Post EMS", "Standard", 0.1, 5.0, 500.0, 6),
            createRate("Bangkok", "Hong Kong", "Thai Post EMS", "Standard", 5.1, 10.0, 700.0, 6),
            createRate("Bangkok", "Hong Kong", "UPS", "Express", 0.1, 5.0, 950.0, 2),
            createRate("Bangkok", "Hong Kong", "UPS", "Standard", 0.1, 5.0, 550.0, 7),
            
            // Bangkok to Indonesia - Multiple options
            createRate("Bangkok", "Indonesia", "DHL Express", "Express", 0.1, 5.0, 950.0, 4),
            createRate("Bangkok", "Indonesia", "DHL Express", "Express", 5.1, 10.0, 1400.0, 4),
            createRate("Bangkok", "Indonesia", "Thai Post EMS", "Standard", 0.1, 5.0, 480.0, 7),
            createRate("Bangkok", "Indonesia", "Thai Post EMS", "Standard", 5.1, 10.0, 680.0, 7),
            createRate("Bangkok", "Indonesia", "J&T Express", "Economy", 0.1, 5.0, 380.0, 10),
            createRate("Bangkok", "Indonesia", "J&T Express", "Economy", 5.1, 10.0, 550.0, 10),
            createRate("Bangkok", "Indonesia", "FedEx", "Express", 0.1, 5.0, 1000.0, 4),
            createRate("Bangkok", "Indonesia", "Kerry Express", "Economy", 0.1, 5.0, 400.0, 9),
            
            // Chiang Mai routes - More options
            createRate("Chiang Mai", "Singapore", "DHL Express", "Express", 0.1, 5.0, 950.0, 3),
            createRate("Chiang Mai", "Singapore", "Thai Post EMS", "Standard", 0.1, 5.0, 550.0, 6),
            createRate("Chiang Mai", "Singapore", "FedEx", "Express", 0.1, 5.0, 1000.0, 3),
            createRate("Chiang Mai", "Malaysia", "DHL Express", "Express", 0.1, 5.0, 880.0, 4),
            createRate("Chiang Mai", "Malaysia", "Thai Post EMS", "Standard", 0.1, 5.0, 520.0, 7),
            createRate("Chiang Mai", "Malaysia", "Kerry Express", "Economy", 0.1, 5.0, 400.0, 9),
            createRate("Chiang Mai", "Hong Kong", "DHL Express", "Express", 0.1, 5.0, 980.0, 3),
            createRate("Chiang Mai", "Hong Kong", "Thai Post EMS", "Standard", 0.1, 5.0, 580.0, 7),
            
            // Phuket routes - More options
            createRate("Phuket", "Singapore", "DHL Express", "Express", 0.1, 5.0, 920.0, 3),
            createRate("Phuket", "Singapore", "Thai Post EMS", "Standard", 0.1, 5.0, 530.0, 6),
            createRate("Phuket", "Singapore", "FedEx", "Express", 0.1, 5.0, 970.0, 3),
            createRate("Phuket", "Malaysia", "DHL Express", "Express", 0.1, 5.0, 850.0, 4),
            createRate("Phuket", "Malaysia", "Thai Post EMS", "Standard", 0.1, 5.0, 490.0, 7),
            createRate("Phuket", "Malaysia", "Kerry Express", "Economy", 0.1, 5.0, 380.0, 9),
            createRate("Phuket", "Hong Kong", "DHL Express", "Express", 0.1, 5.0, 950.0, 3),
            createRate("Phuket", "Hong Kong", "Thai Post EMS", "Standard", 0.1, 5.0, 540.0, 7),
        )
        
        // Create indexes before inserting data (for better performance)
        logger.info("Creating database indexes...")
        createShippingRatesIndexes(db)
        
        logger.info("Inserting ${shippingRates.size} shipping rates...")
        collection.insertMany(shippingRates)
        
        logger.info("✅ Successfully seeded ${shippingRates.size} shipping rates!")
        logger.info("📊 Summary:")
        logger.info("   - Origins: ${shippingRates.map { it.getString("origin") }.distinct().size}")
        logger.info("   - Destinations: ${shippingRates.map { it.getString("destination") }.distinct().size}")
        logger.info("   - Carriers: ${shippingRates.map { it.getString("carrier") }.distinct().size}")
        
    } catch (e: Exception) {
        logger.error("❌ Failed to seed shipping rates", e)
        throw e
    } finally {
        disconnectDatabase()
    }
}

private fun createRate(
    origin: String,
    destination: String,
    carrier: String,
    serviceType: String,
    weightMin: Double,
    weightMax: Double,
    priceTHB: Double,
    estimatedDays: Int
): Document {
    return Document()
        .append("origin", origin)
        .append("destination", destination)
        .append("carrier", carrier)
        .append("serviceType", serviceType)
        .append("weightRange", Document()
            .append("min", weightMin)
            .append("max", weightMax)
        )
        .append("priceTHB", priceTHB)
        .append("estimatedDays", estimatedDays)
        .append("lastUpdated", System.currentTimeMillis())
}
