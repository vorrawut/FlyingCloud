package com.flyingcloud.modules.core

import com.flyingcloud.modules.core.middleware.installSecurityHeaders
import io.ktor.server.application.Application

fun registerCoreModule(application: Application) {
    // Core module provides database connection and middleware
    // Routes are registered in Application.kt
    
    // Install security headers
    installSecurityHeaders()
    
    val logger = org.slf4j.LoggerFactory.getLogger("CoreModule")
    logger.info("✅ Core module registered")
}
