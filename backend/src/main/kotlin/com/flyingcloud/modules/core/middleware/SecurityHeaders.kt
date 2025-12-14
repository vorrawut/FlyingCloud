package com.flyingcloud.modules.core.middleware

import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.response.*
import org.slf4j.LoggerFactory

private val logger = LoggerFactory.getLogger("SecurityHeaders")

/**
 * Security headers middleware for production
 * Adds security headers to all responses
 */
fun Application.installSecurityHeaders() {
    intercept(ApplicationCallPipeline.Plugins) {
        call.response.headers.append(
            HttpHeaders.XContentTypeOptions,
            "nosniff"
        )
        call.response.headers.append(
            HttpHeaders.XFrameOptions,
            "DENY"
        )
        call.response.headers.append(
            HttpHeaders.XSSProtection,
            "1; mode=block"
        )
        call.response.headers.append(
            HttpHeaders.ReferrerPolicy,
            "strict-origin-when-cross-origin"
        )
        
        // Only add HSTS in production with HTTPS
        val isProduction = System.getenv("NODE_ENV") == "production"
        val isHttps = call.request.origin.scheme == "https"
        if (isProduction && isHttps) {
            call.response.headers.append(
                HttpHeaders.StrictTransportSecurity,
                "max-age=31536000; includeSubDomains"
            )
        }
    }
    
    logger.info("✅ Security headers middleware installed")
}

