#!/bin/bash
# ═══════════════════════════════════════════════════
# Fly.io deployment script for Employee Assessment System
# ═══════════════════════════════════════════════════

set -e

echo "🚀 Deploying Employee Assessment System to fly.io..."

# Check if flyctl is installed
if ! command -v flyctl &> /dev/null; then
    echo "❌ flyctl not found. Installing..."
    curl -L https://fly.io/install.sh | sh
fi

# Login if needed
echo "🔐 Checking fly.io authentication..."
flyctl auth whoami || flyctl auth login

# Create app if it doesn't exist
echo "📦 Setting up fly.io app..."
if ! flyctl status --app employee-assessment &> /dev/null; then
    echo "➕ Creating new app..."
    flyctl apps create employee-assessment
fi

# Create volume for persistent database
echo "💾 Setting up persistent volume..."
if ! flyctl volumes list --app employee-assessment | grep -q employee-assessment-data; then
    echo "➕ Creating volume..."
    flyctl volumes create employee-assessment-data --region jnb --size 1gb
fi

# Deploy
echo "🚢 Building and deploying..."
flyctl deploy

echo ""
echo "✅ Deployment complete!"
echo "📍 URL: https://employee-assessment.fly.dev"
echo "📊 Dashboard: https://fly.io/apps/employee-assessment"
echo ""
echo "🎉 First steps:"
echo "   1. Visit the URL"
echo "   2. Go to /admin/init to create admin key"
echo "   3. Save the key safely"
echo "   4. Use it to access /admin/dashboard"
