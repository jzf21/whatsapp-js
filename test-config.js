const axios = require('axios');
require('dotenv').config();

// Test configuration
async function testConfiguration() {
  console.log('🔍 Testing WhatsApp Messenger Configuration...\n');
  
  // Check environment variables
  const requiredVars = ['WHATSAPP_TOKEN', 'PHONE_NUMBER_ID', 'VERIFY_TOKEN'];
  const missingVars = requiredVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.log('❌ Missing environment variables:', missingVars.join(', '));
    return false;
  }
  
  console.log('✅ All required environment variables are set');
  console.log(`📱 Phone Number ID: ${process.env.PHONE_NUMBER_ID}`);
  console.log(`🔑 Verify Token: ${process.env.VERIFY_TOKEN}`);
  console.log(`🎫 WhatsApp Token: ${process.env.WHATSAPP_TOKEN.substring(0, 20)}...`);
  
  return true;
}

// Test WhatsApp API connectivity
async function testWhatsAppAPI() {
  console.log('\n🌐 Testing WhatsApp Business API connectivity...');
  
  try {
    const url = `https://graph.facebook.com/v18.0/${process.env.PHONE_NUMBER_ID}`;
    const response = await axios.get(url, {
      headers: {
        'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`
      }
    });
    
    console.log('✅ WhatsApp API connection successful');
    console.log(`📞 Phone Number: ${response.data.display_phone_number}`);
    console.log(`🏢 Business Name: ${response.data.name || 'Not set'}`);
    
    return true;
  } catch (error) {
    console.log('❌ WhatsApp API connection failed');
    console.log('Error:', error.response?.data?.error?.message || error.message);
    return false;
  }
}

// Run all tests
async function runTests() {
  const configOk = await testConfiguration();
  
  if (configOk) {
    await testWhatsAppAPI();
  }
  
  console.log('\n📋 Next Steps:');
  console.log('1. Start the server: npm start');
  console.log('2. Use ngrok to expose localhost: ngrok http 3000');
  console.log('3. Set webhook URL in WhatsApp Business API to: https://your-ngrok-url/webhook');
  console.log('4. Send a message to your WhatsApp Business number to test');
}

runTests().catch(console.error);
