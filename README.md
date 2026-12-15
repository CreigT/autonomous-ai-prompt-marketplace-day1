# Autonomous AI Commerce Storefront - Day 1: AI Prompt Marketplace

A simple, production-ready, customer-facing storefront for an autonomous AI commerce system.

This is a static HTML site designed for easy deployment to Vercel. AI agents can update product data daily via the products.json file or by regenerating this page.

## Features
- Beautiful, mobile-responsive landing page
- Free sample prompts
- Premium prompt packs with clear paywall
- Easy navigation
- Stripe-ready checkout (add your payment link)
- Zero human involvement for daily operations once variables are set

## Quick Start (Add Variables & Deploy)

1. Fork or clone this repo.
2. Edit `config.js` and replace the placeholders:
   - `STRIPE_CHECKOUT_URL`: Your Stripe Payment Link or Checkout URL
   - `STORE_NAME`, `TAGLINE`, etc. (optional branding)
3. Push to GitHub.
4. Deploy to Vercel (connect the repo).
5. That's it. The site is live.

For full autonomy: Schedule an AI agent (via n8n, Make, or custom) to update `products.json` and commit daily, or regenerate the entire site.

## Tech Stack
- Pure HTML + Tailwind CSS (CDN)
- Vanilla JS
- Static – no backend required for Day 1
- Vercel-ready

## Integration with Full Agent Ecosystem
This storefront is the customer-facing layer. Future modules (CEO Agent, Product Research Agent, etc.) will feed product ideas, pricing, and content into this site automatically.

## License
MIT - Use freely for your autonomous commerce company.
