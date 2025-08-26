# WhatsApp Messenger

A Node.js application that receives WhatsApp messages and automatically responds with "hi".

## Features

- Receives incoming WhatsApp messages via webhook
- Automatically responds with "hi" to any text message
- Built using WhatsApp Business API
- Express.js server for handling webhooks
- Health check endpoint
- Manual message sending endpoint

## Prerequisites

- Node.js (v14 or higher)
- WhatsApp Business API access
- ngrok (for local development) or a public server

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Your `.env` file should contain:
   ```
   WHATSAPP_TOKEN=your_whatsapp_access_token
   PHONE_NUMBER_ID=your_phone_number_id
   VERIFY_TOKEN=your_verify_token
   GEMINI_API_KEY=your_gemini_api_key (optional)
   ```

3. **Run the application:**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

## Usage

### Local Development

1. Start the server:
   ```bash
   npm start
   ```

2. Use ngrok to expose your local server:
   ```bash
   ngrok http 3000
   ```

3. Configure your WhatsApp Business API webhook URL to point to:
   ```
   https://your-ngrok-url.ngrok.io/webhook
   ```

### Endpoints

- **GET /webhook** - Webhook verification endpoint
- **POST /webhook** - Receives WhatsApp messages
- **GET /health** - Health check and configuration status
- **POST /send-message** - Manual message sending (for testing)

### Manual Message Sending

Send a POST request to `/send-message` with:
```json
{
  "to": "phone_number_with_country_code",
  "message": "Your message here"
}
```

Example:
```bash
curl -X POST http://localhost:3000/send-message \
  -H "Content-Type: application/json" \
  -d '{"to": "1234567890", "message": "Hello World!"}'
```

## How It Works

1. WhatsApp sends incoming messages to your webhook URL (`/webhook`)
2. The application receives the message and extracts the sender's phone number
3. It automatically sends "hi" as a response using the WhatsApp Business API
4. All interactions are logged to the console

## Configuration

### WhatsApp Business API Setup

1. Create a WhatsApp Business API account
2. Get your access token and phone number ID
3. Set up a webhook URL pointing to your server
4. Use the verify token you defined in your `.env` file

### Webhook Verification

When setting up the webhook in WhatsApp Business API:
- **Callback URL:** `https://your-domain.com/webhook`
- **Verify Token:** Use the same token as in your `.env` file
- **Webhook Fields:** Select "messages"

## Development

The application uses:
- **Express.js** for the web server
- **Axios** for HTTP requests to WhatsApp API
- **dotenv** for environment variable management
- **body-parser** for parsing JSON requests

## Logging

The application logs:
- Incoming messages with sender information
- Outgoing message confirmations
- Any errors during message processing
- Server startup information

## Error Handling

- Webhook verification failures
- Message sending errors
- Invalid request formats
- Missing environment variables

## Security Notes

- Keep your WhatsApp access token secure
- Use HTTPS in production
- Validate incoming webhook signatures (recommended for production)
- Implement rate limiting for production use
