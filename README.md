# 🍕 PizzaHub — Pizza Ordering & Delivery Platform

PizzaHub is a pizza ordering and delivery platform where customers can discover restaurants, explore pizza menus, and place orders. Vendors can manage their restaurant profiles, publish menu items, and handle customer orders, while administrators manage users, menu approvals, and platform transactions.

🌐 **Live Website:** https://pizzahub-client-black.vercel.app/

## ✨ Features

### 👤 Authentication

- Sign up and sign in using email and password.
- Google authentication.
- Separate account roles for Customers and Vendors.
- Role-based dashboards and protected routes.
- Secure authentication and server-side role verification.
- Blocked users cannot access protected platform features.

### 🍕 Customer Features

- Browse approved and available menu items without signing in.
- Search and filter menu items by name, category, and location.
- View detailed menu item information and restaurant details.
- Place orders with a delivery date, address, and optional message.
- Track order status.
- View order history and order details.
- Cancel pending orders.
- Customer dashboard with order statistics.
- Manage profile information.

### 🏪 Vendor Features

- Create and manage restaurant profiles.
- Add menu items with image uploads.
- Update, delete, and manage menu item availability.
- Track menu item approval status.
- View and manage customer orders.
- Accept or reject pending orders.
- Vendor dashboard with menu and order statistics.
- Manage subscription plans.
- Upgrade to Premium for unlimited active menu items, a Premium badge, and featured menu placement.

### 🛠️ Admin Features

- Admin dashboard with platform statistics.
- View and manage registered users.
- Search users and filter by role.
- Block and unblock users.
- Review and manage menu items.
- Approve or reject menu items.
- Manage menu item availability.
- View platform transactions.

### 💳 Premium Payment

- One-time $10 USD Premium upgrade.
- Secure Stripe Checkout integration.
- Stripe webhook verification.
- Premium access is activated only after successful payment verification.

### 🏠 Homepage & UI

- Responsive pizza-themed homepage.
- Featured menu items.
- Pizza categories.
- Why Choose PizzaHub section.
- Pizza Lovers' Tips section.
- Smooth animations using Motion.
- Responsive layouts for desktop, tablet, and mobile devices.

## 🧰 Technology Stack

**Frontend**

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Motion
- Lucide React
- Sonner
- Better Auth

**Backend**

- Node.js
- Express.js
- MongoDB
- Better Auth JWT verification
- Stripe
- ImgBB image hosting

## 🚀 Run Locally

### Prerequisites

- Node.js
- npm
- MongoDB database
- Google OAuth credentials
- ImgBB API key
- Stripe account (for payment functionality)

### 1. Clone the frontend repository

```bash
git clone FRONTEND_REPOSITORY_URL
cd pizzahub-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the frontend root directory.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Add the Better Auth and Google OAuth environment variables required by your authentication configuration.

### 4. Start the frontend

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Run the backend

The backend is maintained separately. Configure its environment variables, install its dependencies, and start the Express server.

```bash
npm install
npm run dev
```

The backend runs on port `5000` by default.

## 🔐 Environment Variables

Never commit environment files or expose secret keys in your repository.

**Frontend**

- `NEXT_PUBLIC_API_URL`
- Better Auth configuration variables used by the project
- Google OAuth configuration variables used by the project

**Backend**

- `DB_USER`
- `DB_PASSWORD`
- `IMGBB_API_KEY`
- `BETTER_AUTH_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_ID`
- `CLIENT_URL`
- `PORT` (optional)

Use your own credentials and configure the production values in your deployment environment.

## 💳 Payment Information

PizzaHub uses Stripe Checkout for a one-time Premium upgrade payment of **$10 USD**.

Premium features include:

- Unlimited active menu items.
- Premium vendor badge.
- Featured menu placement.

The backend verifies Stripe webhook events before activating Premium access.

## 📁 Project Structure

The project is maintained in two separate applications:

```text
PizzaHub/
├── pizzahub-client/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   └── package.json
│
└── pizzahub-server/
    ├── index.js
    ├── package.json
    └── ...
```

## 🌐 Live Demo

Visit PizzaHub:

**https://pizzahub-client-black.vercel.app/**

---

Made with ❤️ for pizza lovers.
