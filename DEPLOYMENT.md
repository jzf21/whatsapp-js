# WhatsApp Messenger Deployment Guide

## Current Status ✅

Your WhatsApp messenger is successfully created and configured! The server is running on port 3000.

## What's Working

- ✅ Environment variables are properly configured
- ✅ WhatsApp Business API connection is successful
- ✅ Server is running and ready to receive webhooks
- ✅ Phone Number: +1 (555) 144-5349

## Next Steps to Make It Live

### 1. Expose Your Local Server (For Testing)

You have several options:

#### Option A: Using ngrok (Recommended for testing)
```bash
# Install ngrok if you haven't already
brew install ngrok

# Run ngrok in a new terminal (keep the server running in the current one)
ngrok http 3000
```

#### Option B: Use the setup script
```bash
./setup-webhook.sh
```

### 2. Configure WhatsApp Business API Webhook

1. Go to your WhatsApp Business API dashboard
2. Navigate to Configuration > Webhooks
3. Set the webhook URL to: `https://your-ngrok-url.ngrok.io/webhook`
4. Set the verify token to: `my_verify_token`
5. Subscribe to the "messages" webhook field

### 3. Test the Messenger

1. Send any text message to your WhatsApp Business number: +1 (555) 144-5349
2. The messenger will automatically reply with "hi"
3. Check the server logs to see the message processing

## Server Endpoints

- **Webhook**: `http://localhost:3000/webhook` (for WhatsApp)
- **Health Check**: `http://localhost:3000/health` (to verify server status)
- **Manual Send**: `http://localhost:3000/send-message` (for testing)

## Testing Manual Message Sending

You can test sending messages manually:

```bash
curl -X POST http://localhost:3000/send-message \
  -H "Content-Type: application/json" \
  -d '{"to": "PHONE_NUMBER_WITH_COUNTRY_CODE", "message": "Test message"}'
```

## Production Deployment

For production, consider:

1. **Deploy to a cloud service** (Heroku, AWS, Google Cloud, etc.)
2. **Use a proper domain** instead of ngrok
3. **Add HTTPS** (required by WhatsApp)
4. **Implement proper error handling**
5. **Add logging and monitoring**
6. **Set up webhook signature verification**

## How the Auto-Reply Works

1. Someone sends a message to your WhatsApp Business number
2. WhatsApp sends the message data to your webhook URL
3. Your server receives the message and extracts the sender's phone number
4. The server automatically sends "hi" back to the sender
5. The conversation continues with "hi" responses to any new messages

## Customizing the Response

To change the auto-reply message, edit the `sendMessage` call in `index.js`:

```javascript
// Change this line:
await sendMessage(from, 'hi');

// To something like:
await sendMessage(from, 'Hello! Thanks for your message. I will get back to you soon.');
```

## Troubleshooting

- **Server not responding**: Check if it's running on port 3000
- **Webhook verification fails**: Ensure verify token matches
- **Messages not being received**: Check webhook subscription and URL
- **Can't send messages**: Verify WhatsApp token and phone number ID

Your WhatsApp messenger is ready to go! 🎉
