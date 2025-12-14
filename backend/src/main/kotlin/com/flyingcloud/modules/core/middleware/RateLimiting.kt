package com.flyingcloud.modules.core.middleware

import io.ktor.server.application.*
import io.ktor.server.response.*
import io.ktor.http.*
import org.slf4j.LoggerFactory
import java.util.concurrent.ConcurrentHashMap

private val logger = LoggerFactory.getLogger("RateLimiting")

/**
 * Simple in-memory rate limiter
 * For production, consider using Redis-based rate limiting
 */
class RateLimiter(
    private val maxRequests: Int = 100,
    private val windowMs: Long = 60000 // 1 minute
) {
    private val requests = ConcurrentHashMap<String, MutableList<Long>>()
    
    fun isAllowed(clientId: String): Boolean {
        val now = System.currentTimeMillis()
        val clientRequests = requests.getOrPut(clientId) { mutableListOf() }
        
        // Remove old requests outside the window
        clientRequests.removeAll { it < now - windowMs }
        
        // Check if limit exceeded
        if (clientRequests.size >= maxRequests) {
            return false
        }
        
        // Add current request
        clientRequests.add(now)
        return true
    }
    
    fun getRemainingRequests(clientId: String): Int {
        val now = System.currentTimeMillis()
        val clientRequests = requests[clientId] ?: return maxRequests
        clientRequests.removeAll { it < now - windowMs }
        return maxRequests - clientRequests.size
    }
}

private val rateLimiter = RateLimiter(
    maxRequests = System.getenv("RATE_LIMIT_MAX")?.toIntOrNull() ?: 100,
    windowMs = System.getenv("RATE_LIMIT_WINDOW_MS")?.toLongOrNull() ?: 60000
)

/**
 * Rate limiting middleware
 * Limits requests per IP address
 */
suspend fun ApplicationCall.rateLimit(): Boolean {
    val clientId = request.origin.remoteHost
    val isAllowed = rateLimiter.isAllowed(clientId)
    
    if (!isAllowed) {
        val remaining = rateLimiter.getRemainingRequests(clientId)
        respond(
            HttpStatusCode.TooManyRequests,
            mapOf(
                "error" to "Rate limit exceeded",
                "retryAfter" to 60,
                "remainingRequests" to remaining
            )
        )
        return false
    }
    
    // Add rate limit headers
    response.headers.append("X-RateLimit-Limit", rateLimiter.maxRequests.toString())
    response.headers.append("X-RateLimit-Remaining", rateLimiter.getRemainingRequests(clientId).toString())
    
    return true
}

