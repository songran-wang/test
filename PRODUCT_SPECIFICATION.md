# Product Specification Document

## 1. Product Overview

**Product Name:** Demo Full-Stack Application (API + Web Client)

**Purpose:**  
A full-stack demo application consisting of a REST API backend and a single-page web frontend. The product provides user management, authentication, product catalog with categories, and order management. It is intended as a reference implementation, learning base, or starting point for building similar business applications.

**Scope:**  
- Backend: REST API (FastAPI, async, SQLite/DB).
- Frontend: SPA (React, TypeScript, Vite) consuming the API with login-protected and public areas.

---

## 2. Target Users

- **End users:** Register, log in, browse products, view product details, manage profile, and place/view orders.
- **Administrators:** Same as end users, plus manage users, categories, products, and view/update all orders.

---

## 3. Features & How They Work

### 3.1 Authentication

- **Registration**  
  - User can register with email, username, password, and optional full name.  
  - Email and username must be unique.  
  - After successful registration, user is redirected to login.

- **Login**  
  - User logs in with username (or email) and password.  
  - On success, the server returns an access token (and optional refresh token).  
  - The frontend stores tokens and sends the access token in the `Authorization` header for protected requests.  
  - Invalid or expired token results in 401; frontend clears storage and redirects to login.

- **Session / Token**  
  - Access token is used for API authorization.  
  - Refresh token (if implemented) can be used to obtain a new access token without re-entering password.  
  - Logout clears stored tokens and returns the user to the public area.

### 3.2 User Management

- **Profile (current user)**  
  - Logged-in user can view and edit their own profile (e.g. full name, bio).  
  - Changes are persisted via the API.

- **User list (admin or designated role)**  
  - List users with pagination.  
  - Optional: view user details, disable/enable user, or delete user, subject to permissions (e.g. admin only or self-delete).

### 3.3 Categories

- **List categories**  
  - Display all categories (flat or tree, as designed).  
  - Optional: filter by parent (e.g. parent_id) for hierarchy.

- **Create / Edit / Delete category**  
  - Authenticated users (or admin only) can create a category with name, slug, optional description, optional parent.  
  - Same users can edit (name, slug, description, parent) and delete categories.  
  - Slug must be unique; used in URLs or API filters.

### 3.4 Products (Items)

- **List products**  
  - Public or authenticated users can list products with pagination.  
  - Optional filters: category, active/inactive status.  
  - Each item shows at least: title, price, stock, optional image, category.

- **Product detail**  
  - Anyone can open a product by ID (or slug) and see full details: title, description, price, stock, image, category.  
  - Logged-in user may see a “Place order” or “Add to cart” entry point.

- **Create / Edit / Delete product**  
  - Authenticated users (or admin) can create products (title, slug, description, price, stock, image URL, category, active flag).  
  - Same users can update or delete products.  
  - Slug must be unique.

### 3.5 Orders

- **Create order**  
  - Logged-in user submits an order with one or more line items (item ID, quantity, unit price).  
  - Optional: shipping address, note.  
  - Backend validates items exist and stock is sufficient; reduces stock and creates order with status (e.g. pending).  
  - Total amount is computed from line items.

- **List orders**  
  - Logged-in user sees only their own orders, with pagination and optional status filter.  
  - Admin sees all orders (optional “admin view” toggle) with same filters.

- **Order detail**  
  - User (or admin) opens an order by ID and sees: status, total, line items (item, quantity, unit price, subtotal), shipping address, note, timestamps.  
  - User (or admin) can update order status (e.g. pending → paid → shipped → completed, or cancelled) where allowed by business rules.

### 3.6 General Behavior

- **Authorization**  
  - Endpoints that modify data or access private resources require a valid access token.  
  - Some endpoints (e.g. list products, product detail) may be public.  
  - Admin-only actions (e.g. list all users, list all orders) are restricted by role (e.g. is_superuser).

- **Errors**  
  - API returns appropriate HTTP status codes (400, 401, 403, 404, 422, 500).  
  - Validation errors (e.g. invalid body) return 422 with error details.  
  - Frontend shows user-friendly messages where applicable (e.g. “Login failed”, “Product not found”).

- **Navigation & routing**  
  - Frontend has distinct routes for: home, login, register, dashboard, users, categories, products list, product detail, orders list, order detail, profile.  
  - Protected routes redirect unauthenticated users to login.  
  - 404 page is shown for unknown paths.

---

## 4. Non-Functional Expectations

- **API**  
  - REST over HTTP/HTTPS.  
  - JSON request/response.  
  - CORS configured to allow the frontend origin (e.g. localhost:3000).  
  - Health check endpoint (e.g. `/api/v1/health` or `/health`) for availability checks.

- **Frontend**  
  - Responsive layout; usable on desktop and small screens.  
  - Forms validate required fields and show errors.  
  - Loading states and basic error handling for API calls.

- **Data**  
  - Persistent storage (e.g. SQLite or other DB) for users, categories, products, orders, and order lines.  
  - Passwords stored hashed; tokens signed (e.g. JWT).

---

## 5. Out of Scope (for this spec)

- Payment gateway integration.
- Email verification or password reset flows (can be added later).
- File upload for product images (currently URL-only).
- Real-time notifications or websockets.
- Mobile native apps.

---

## 6. Summary

The product is a **demo e-commerce–style application** with:

- **Purpose:** Demonstrate and implement user auth, product catalog, categories, and orders end-to-end.  
- **Features:** Registration, login, profile, user list, category CRUD, product CRUD and listing, order creation and management, with role-based access where applicable.  
- **How it works:** Frontend (React SPA) talks to backend (REST API); users authenticate via tokens; data is persisted in a database; admins have extended permissions over users and orders.

This document describes the desired features, purpose, and behavior for implementation and testing.
