# Ecommerce Store API

This is a simple ecommerce store backend built with Node.js and Express.js. It features APIs for managing user carts, checkout with automatic order discounts, admin operations for configuring discount rules.

## Features

- Add items to user cart (consolidating quantities for identical items)
- Retrieve, update (by item ID), and delete items from cart
- Checkout cart with *automatic* 10% discount on every nth order (configurable by admin)
- Admin APIs to configure nth order discount and view order statistics
- In-memory data store (no external database required)
- Postman collection included for easy API testing

## To Be

- Going forward will add JWT based authentication and add authorization level for admins.
- Use redis level locking for multiple instances. 
- Move user id from request params.

## Project Structure

- `app.js` — Main application entrypoint
- `routes/` — Route handlers (`cart.js`, `checkout.js`, `admin.js`)
- `services/` — Business logic for cart and order functionality
- `data/store.js` — In-memory data stores for carts, orders, and discount configuration
- `uniblox_collection.json` — Postman collection for API reference

## Getting Started

### Prerequisites

- Node.js (v14+ recommended)
- npm or yarn package manager
