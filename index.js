const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// WhatsApp Business API configuration
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

// Webhook verification (GET request)
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('Webhook verified successfully!');
      res.status(200).send(challenge);
    } else {
      console.log('Webhook verification failed!');
      res.sendStatus(403);
    }
  }
});

// Webhook for receiving messages (POST request)
app.post('/webhook', async (req, res) => {
  try {
    const body = req.body;

    // Check if this is a WhatsApp message
    if (body.object === 'whatsapp_business_account') {
      body.entry.forEach(entry => {
        entry.changes.forEach(change => {
          if (change.field === 'messages') {
            const messages = change.value.messages;
            
            if (messages) {
              messages.forEach(async (message) => {
                const from = message.from;
                const messageBody = message.text?.body;
                const messageType = message.type;

                console.log(`Received message from ${from}: ${messageBody}`);
                console.log(`Message type: ${messageType}`);

                // Send "hi" response to any incoming message
                if (messageType === 'text') {
                  await sendMessage(from, 'hi');
                }
              });
            }
          }
        });
      });
    }

    res.status(200).send('EVENT_RECEIVED');
  } catch (error) {
    console.error('Error processing webhook:', error);
    res.status(500).send('Error processing webhook');
  }
});

// Function to send a message via WhatsApp Business API
async function sendMessage(to, message) {
  try {
    const url = `https://graph.facebook.com/v18.0/${PHONE_NUMBER_ID}/messages`;
    
    const data = {
      messaging_product: 'whatsapp',
      to: to,
      type: 'text',
      text: {
        body: message
      }
    };

    const config = {
      headers: {
        'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json'
      }
    };

    const response = await axios.post(url, data, config);
    console.log(`Message sent successfully to ${to}: ${message}`);
    console.log('Response:', response.data);
    
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error.response?.data || error.message);
    console.log('errorrrr')
    throw error;
  }
}

// Test endpoint to send a message manually
app.post('/send-message', async (req, res) => {
  try {
    const { to, message } = req.body;
    
    if (!to || !message) {
      return res.status(400).json({ error: 'Missing required fields: to, message' });
    }

    const result = await sendMessage(to, message);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    config: {
      phoneNumberId: PHONE_NUMBER_ID ? 'Set' : 'Not set',
      token: WHATSAPP_TOKEN ? 'Set' : 'Not set',
      verifyToken: VERIFY_TOKEN ? 'Set' : 'Not set'
    }
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`WhatsApp Messenger Server running on port ${PORT}`);
  console.log(`Webhook URL: http://localhost:${PORT}/webhook`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log('Configuration:');
  console.log(`- Phone Number ID: ${PHONE_NUMBER_ID ? 'Set' : 'Not set'}`);
  console.log(`- WhatsApp Token: ${WHATSAPP_TOKEN ? 'Set' : 'Not set'}`);
  console.log(`- Verify Token: ${VERIFY_TOKEN ? 'Set' : 'Not set'}`);
});

module.exports = app;
