# 🍕 PizzaHub

**PizzaHub** is a full-stack pizza ordering and delivery platform that connects customers with restaurants. Customers can explore available pizzas, place orders, and track their order status, while vendors can manage their restaurants, menu items, and customer orders.

The platform also includes an admin dashboard for managing users, menu items, and payment transactions.

## ✨ Features

### 👤 Authentication

- Customer and vendor registration.
- Email and password authentication.
- Google OAuth authentication.
- Role-based access control.
- Protected dashboards and API routes.
- Blocked-user access protection.

### 🍕 Customer Features

- Browse approved and available pizza items.
- Search and filter menu items.
- Filter by category and location.
- Sort items by price.
- View detailed menu item information.
- Place orders with delivery details.
- Track order status.
- Cancel pending orders.
- Manage profile information.

### 🏪 Vendor Features

- Manage restaurant profile.
- Add, edit, and delete menu items.
- Upload menu item images using ImgBB.
- Manage menu item availability.
- View and manage customer orders.
- Accept or reject orders.
- View dashboard statistics.
- Upgrade to Premium through Stripe.
- Access unlimited active menu items with Premium.

### 🛡️ Admin Features

- View dashboard statistics.
- Manage customers and vendors.
- Block and unblock users.
- Approve or reject menu items.
- Manage menu item availability.
- Delete menu items.
- View payment transactions.

### 💳 Payment System

- Stripe Checkout integration.
- One-time $10 Premium upgrade.
- Stripe webhook verification.
- Automatic Premium activation after successful payment.
- Transaction records stored in MongoDB.

## 🛠️ Technologies Used

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Motion
- Lucide React
- Sonner

### Backend

- Node.js
- Express.js
- MongoDB
- Better Auth
- JWT
- Multer
- ImgBB API
- Stripe

## 📁 Project Structure

The project has two separate applications:

- `pizzahub-client` — Next.js frontend.
- `pizzahub-server` — Express.js backend.

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

You will also need accounts or API credentials for Better Auth, Google OAuth, ImgBB, and Stripe.

### 1. Clone the repositories

**Frontend:**

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
cd pizzahub-client
npm install
```

**Backend:**

```bash
git clone YOUR_SERVER_REPOSITORY_URL
cd pizzahub-server
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the frontend project and a `.env` file in the backend project.

**Frontend (`.env.local`):**

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

**Backend (`.env`):**

```env
PORT=5000
BETTER_AUTH_DB_URI=your_mongodb_connection_string
BETTER_AUTH_URL=http://localhost:3000
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
STRIPE_PRICE_ID=your_stripe_price_id
IMGBB_API_KEY=your_imgbb_api_key
```

Use your actual environment variable names from your project configuration. Never commit `.env` or `.env.local` files or expose secret keys publicly.

### 3. Run the applications

**Start the backend:**

```bash
npm run dev
```

**Start the frontend:**

```bash
npm run dev
```

Open your browser:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 🔐 Authentication and Authorization

PizzaHub uses Better Auth for authentication and JWT for securing backend API requests.

1. Users register or sign in through Better Auth.
2. After authentication, the frontend obtains a JWT.
3. The frontend sends the token in the `Authorization` header.
4. The backend verifies the JWT using Better Auth's JWKS endpoint.
5. The backend checks the user's role and account status.
6. Protected endpoints allow or reject requests based on authentication, role, and resource ownership.

Example request:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🌐 API Overview

The backend provides REST API endpoints for authentication-protected and public application features.

| Feature                        | Endpoint                                   |
| ------------------------------ | ------------------------------------------ |
| Browse menu items              | `GET /api/menu-items`                      |
| Get menu item details          | `GET /api/menu-items/:id`                  |
| Create an order                | `POST /api/orders`                         |
| Get customer orders            | `GET /api/customer/orders`                 |
| Cancel an order                | `PATCH /api/customer/orders/:id/cancel`    |
| Get vendor menu items          | `GET /api/vendor/menu-items`               |
| Get vendor orders              | `GET /api/vendor/orders`                   |
| Get vendor subscription        | `GET /api/vendor/subscription`             |
| Create Stripe Checkout Session | `POST /api/vendor/create-checkout-session` |
| Stripe webhook                 | `POST /api/stripe/webhook`                 |

### Menu API Query Parameters

The menu endpoint supports searching, filtering, and sorting.

Examples:

```text
/api/menu-items?search=pepperoni
/api/menu-items?category=Vegetarian
/api/menu-items?location=Dhaka
/api/menu-items?sort=asc
/api/menu-items?sort=desc
```

Only approved and available menu items are displayed publicly.

## 💰 Premium Subscription

Vendors can upgrade their accounts to Premium with a one-time $10 payment through Stripe.

Premium vendors receive:

- Unlimited active menu items.
- Premium account status.
- Premium badge.
- Priority placement in featured menu sections.

The backend verifies Stripe webhook signatures before activating Premium status and recording successful transactions.

## 🚀 Deployment

- **Frontend Live URL:** YOUR_FRONTEND_DEPLOYMENT_URL
- **Backend Live URL:** YOUR_BACKEND_DEPLOYMENT_URL
- **Frontend Repository:** YOUR_CLIENT_REPOSITORY_URL
- **Backend Repository:** YOUR_SERVER_REPOSITORY_URL

## 👨‍💻 Author

Developed as a full-stack web development project.
