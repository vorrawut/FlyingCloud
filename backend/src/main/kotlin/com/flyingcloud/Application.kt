package com.flyingcloud

import com.flyingcloud.config.database.connectDatabase
import com.flyingcloud.config.database.disconnectDatabase
import com.flyingcloud.modules.core.registerCoreModule
import com.flyingcloud.modules.shipping.registerShippingModule
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.response.*
import io.ktor.server.routing.*
import io.ktor.serialization.kotlinx.json.*
import io.ktor.server.plugins.contentnegotiation.*
import io.ktor.server.plugins.cors.routing.*
import io.ktor.server.plugins.callloging.*
import io.ktor.server.plugins.statuspages.*
import io.ktor.http.*
import io.ktor.server.request.*
import org.slf4j.LoggerFactory
import kotlinx.serialization.json.Json

fun main() {
    val port = System.getenv("PORT")?.toIntOrNull() ?: 3002
    embeddedServer(Netty, port = port, module = Application::module)
        .start(wait = true)
}

fun Application.module() {
    val logger = LoggerFactory.getLogger("Application")
    
    // Validate environment variables
    if (!com.flyingcloud.utils.EnvValidator.validate()) {
        logger.error("Environment validation failed. Please check your configuration.")
        throw IllegalStateException("Environment validation failed")
    }
    
    // CORS - Production ready with specific origins
    install(CORS) {
        allowMethod(HttpMethod.Options)
        allowMethod(HttpMethod.Get)
        allowMethod(HttpMethod.Post)
        allowMethod(HttpMethod.Put)
        allowMethod(HttpMethod.Delete)
        allowHeader(HttpHeaders.ContentType)
        allowHeader(HttpHeaders.Authorization)
        allowCredentials = true
        
        // Production: Use specific origins from environment variable
        val frontendUrl = System.getenv("FRONTEND_URL")
        val isProduction = System.getenv("NODE_ENV") == "production"
        
        if (isProduction && frontendUrl != null) {
            // Production: Only allow specific frontend URL
            allowHost(frontendUrl.removePrefix("http://").removePrefix("https://").split("/").first(), 
                schemes = listOf("https", "http"))
        } else {
            // Development: Allow localhost and any host
            allowHost("localhost", subDomains = listOf(""), schemes = listOf("http"))
            allowHost("127.0.0.1", subDomains = listOf(""), schemes = listOf("http"))
            if (!isProduction) {
                anyHost() // Development fallback
            }
        }
    }
    
    // Content Negotiation (JSON)
    install(ContentNegotiation) {
        json(Json {
            // Only pretty print in development
            prettyPrint = System.getenv("NODE_ENV") != "production"
            isLenient = true
            ignoreUnknownKeys = true
        })
    }
    
    // Call Logging - Production ready
    install(CallLogging) {
        level = if (System.getenv("NODE_ENV") == "production") {
            org.slf4j.event.Level.INFO
        } else {
            org.slf4j.event.Level.DEBUG
        }
        // Don't log health checks in production
        filter { call ->
            call.request.path() != "/health" || System.getenv("NODE_ENV") != "production"
        }
    }
    
    // Status Pages (Error Handling)
    install(StatusPages) {
        exception<Throwable> { call, cause ->
            logger.error("Unhandled error", cause)
            call.respond(
                HttpStatusCode.InternalServerError,
                mapOf("error" to (cause.message ?: "Internal server error"))
            )
        }
    }
    
    // Health Check
    routing {
        get("/health") {
            call.respond(mapOf(
                "status" to "ok",
                "service" to "flying-cloud-backend"
            ))
        }
    }
    
    // Connect to MongoDB
    try {
        connectDatabase()
        logger.info("MongoDB connected successfully")
    } catch (e: Exception) {
        logger.error("Failed to connect to MongoDB", e)
        throw e
    }
    
    // Register modules
    registerCoreModule(this)
    registerShippingModule(this)
    
    val port = environment.config.propertyOrNull("ktor.deployment.port")?.getString() ?: "3002"
      logger.info("Flying Cloud Backend started on port $port")
    
    // Graceful shutdown
    environment.monitor.subscribe(ApplicationStopped) {
        disconnectDatabase()
        logger.info("MongoDB disconnected")
    }
}
