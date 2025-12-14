package com.flyingcloud.modules.shipping

import com.flyingcloud.modules.shipping.routes.shippingRoutes
import io.ktor.server.application.Application
import io.ktor.server.routing.routing
import org.slf4j.LoggerFactory

fun registerShippingModule(application: Application) {
    val logger = LoggerFactory.getLogger("ShippingModule")
    
    application.routing {
        shippingRoutes()
    }
    
    logger.info("✅ Shipping module registered")
}
