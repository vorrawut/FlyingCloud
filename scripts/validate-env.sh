#!/bin/bash

# Environment Variable Validation Script
# Validates that all required environment variables are set

set -e

echo "🔍 Validating environment variables..."

ERRORS=0

# Backend required variables
if [ -z "$MONGODB_URI" ]; then
    echo "❌ MONGODB_URI is not set"
    ERRORS=$((ERRORS + 1))
fi

if [ -z "$PORT" ]; then
    echo "⚠️  PORT is not set (will use default: 3002)"
fi

# Frontend required variables
if [ -z "$NEXT_PUBLIC_API_URL" ]; then
    echo "⚠️  NEXT_PUBLIC_API_URL is not set (frontend may not work)"
fi

# Check MongoDB URI format
if [ ! -z "$MONGODB_URI" ]; then
    if [[ ! "$MONGODB_URI" =~ ^mongodb:// ]] && [[ ! "$MONGODB_URI" =~ ^mongodb\+srv:// ]]; then
        echo "⚠️  MONGODB_URI doesn't appear to be a valid MongoDB connection string"
    fi
fi

# Check PORT is a number
if [ ! -z "$PORT" ]; then
    if ! [[ "$PORT" =~ ^[0-9]+$ ]] || [ "$PORT" -lt 1 ] || [ "$PORT" -gt 65535 ]; then
        echo "❌ PORT must be a number between 1 and 65535"
        ERRORS=$((ERRORS + 1))
    fi
fi

if [ $ERRORS -eq 0 ]; then
    echo "✅ Environment variables validated successfully"
    exit 0
else
    echo "❌ Validation failed with $ERRORS error(s)"
    exit 1
fi
