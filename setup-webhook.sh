#!/bin/bash

# WhatsApp Messenger Setup Script
# This script helps set up the webhook URL for your WhatsApp messenger

echo "🚀 WhatsApp Messenger Setup"
echo "=========================="
echo ""

# Check if ngrok is installed
if ! command -v ngrok &> /dev/null; then
    echo "❌ ngrok is not installed. Please install it first:"
    echo "   brew install ngrok  # macOS with Homebrew"
    echo "   Or download from: https://ngrok.com/download"
    exit 1
fi

echo "✅ ngrok is installed"
echo ""

# Check if the server is running
if curl -s http://localhost:3000/health > /dev/null; then
    echo "✅ WhatsApp messenger server is running"
else
    echo "❌ WhatsApp messenger server is not running"
    echo "   Please start it with: npm start"
    exit 1
fi

echo ""
echo "🌐 Starting ngrok tunnel..."
echo "   This will expose your local server to the internet"
echo "   Keep this terminal open while testing"
echo ""

# Start ngrok
ngrok http 3000
