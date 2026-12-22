
# FARM FRESH MEAT SHOP
## Project Context & Development Guidelines

### 1. Project Overview
Farm Fresh Meat Shop is a web-based meat shop ordering and inventory management system.

Business address:
8, Gajalakshmi Colony, Chromepet,
Tambaram, Chennai - 600044, Tamil Nadu, India.

The system has two interfaces:
- Customer website (public)
- Owner dashboard (private)

### 2. Project Goals
- Display available meat products and prices.
- Allow customers to place orders.
- Allow optional customer registration and login.
- Support UPI payments.
- Support home delivery and shop pickup.
- Allow the owner to manage stock, products and prices.
- Maintain customer records and purchase history.
- Provide order tracking and management.

### 3. Technology Stack
Frontend:
- HTML5
- CSS3
- Vanilla JavaScript

Backend (planned):
- Supabase
- PostgreSQL
- Supabase Authentication
- Supabase Realtime

Hosting (planned):
- Vercel

Version control:
- Git and GitHub

### 4. Design Guidelines
Brand name: Farm Fresh Meat Shop

Design direction:
- Minimal
- Clean
- Premium
- Responsive
- Easy to navigate

Visual guidelines:
- Warm off-white background
- Near-black typography
- Muted forest-green accent
- White product cards
- Subtle borders
- Spacious layouts
- Minimal animations

Typography:
- Inter

Avoid:
- Unnecessary gradients
- Excessive animations
- Cluttered layouts
- Unnecessary features

### 5. Product System
Supported selling units:
- Kilograms (kg)
- 500 grams
- 250 grams
- Pieces
- Packets

Product types:
- Weight-based
- Piece-based
- Packet-based

Weight-based stock will be stored internally in grams.
Prices for weight-based products will be calculated using the price per kilogram.

### 6. Order System
Customer accounts are optional.

Guest customers can order using:
- Name
- Phone number
- Delivery address (when applicable)

Fulfilment methods:
- Home delivery
- Shop pickup

Payment method:
- UPI

Order statuses:
- Pending
- Accepted
- Preparing
- Ready
- Completed
- Rejected
- Cancelled

Weight handling:
- Approximate weight is accepted.
- Actual prepared weight will determine the final amount.
- Customer must be shown the adjusted total before final payment.

### 7. Owner Dashboard
The owner can:
- View incoming orders.
- Manage products.
- Update prices.
- Update available stock.
- Enable or disable product availability.
- Manage order statuses.
- View customer details.
- View customer purchase history.
- Verify payments.

Notifications:
- New orders appear in the owner dashboard.
- Realtime updates are planned.

### 8. Database Plan
Planned PostgreSQL tables:
- profiles
- products
- orders
- order_items
- payments
- addresses

Security requirements:
- Owner-only inventory management.
- Customers can only access their own private orders.
- Secure guest order tracking.
- Server-side price validation.
- Safe stock management.
- Never expose service-role credentials in frontend code.

### 9. Development Rules
- Use vanilla HTML, CSS and JavaScript.
- Do not introduce React or other frameworks without approval.
- Keep code modular and readable.
- Use reusable CSS variables and components.
- Make every page responsive.
- Explain unfamiliar concepts during development.
- Test each feature before moving forward.
- Maintain a consistent folder structure.
- Do not overwrite existing working code without reviewing it.

### 10. Current Development Status

Phase 1: Planning and requirements - Completed.

Phase 2: Frontend development - In progress.

Current task:
Set up the frontend project and build the customer homepage.

### 11. AI Collaboration
ChatGPT:
Project architecture, implementation, integration and teaching.

Claude:
Independent code reviews and debugging.

Gemini:
Technical research and documentation.

GitHub Copilot:
Coding assistance and autocomplete.

v0:
UI design inspiration and prototypes.

All AI-generated changes must follow this document and the existing project structure.
