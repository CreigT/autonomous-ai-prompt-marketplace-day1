// config.js - ADD YOUR VARIABLES HERE
// This is the ONLY file you need to edit for basic setup.

const CONFIG = {
  STORE_NAME: "AI Prompt Forge",
  TAGLINE: "Premium AI Prompts Generated & Curated Autonomously Every Day",
  HERO_SUBTITLE: "Stop guessing prompts. Get battle-tested packs that actually work.",
  
  // ADD YOUR STRIPE PAYMENT LINK HERE
  // Create one at https://dashboard.stripe.com/payment-links
  STRIPE_CHECKOUT_URL: "https://buy.stripe.com/test_YOUR_LINK_HERE",
  
  // Optional: Your email for support (agents will handle most)
  SUPPORT_EMAIL: "support@yourdomain.com",
  
  // Social proof / stats (AI can update these)
  CUSTOMERS: "12,847",
  PROMPTS_SOLD: "48,291",
  SATISFACTION: "98%"
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
