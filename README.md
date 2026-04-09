# CORLETT CO. Full Stack Setup

Premium streetwear e-commerce scaffold with React frontend and Node.js + Express backend using MySQL and Paystack.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MySQL
- Auth: JWT + bcryptjs
- Payments: Paystack
- Uploads: Multer

## Project Structure

- Backend/
- frontend/
- mobile/

## 1) Database Setup

1. Create a MySQL database named `corlett_co`.
2. Import schema:
   - File: `Backend/corlett_co_schema.sql`
3. If you already imported an older schema, run the migration file:

- File: `Backend/migrations/2026-04-07_add_order_payment_fields.sql`

Or run these SQL updates manually:

```sql
ALTER TABLE users ADD COLUMN is_admin TINYINT(1) DEFAULT 0;
ALTER TABLE cart ADD UNIQUE KEY unique_user_product (user_id, product_id);
ALTER TABLE orders ADD COLUMN payment_reference VARCHAR(120) UNIQUE;
ALTER TABLE orders ADD COLUMN paid_at TIMESTAMP NULL;
```

4. Optional: make your user admin for dashboard routes:

```sql
UPDATE users SET is_admin = 1 WHERE email = 'your-admin-email@example.com';
```

## 2) Backend Setup

1. Go to backend:

```bash
cd Backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` in Backend folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=corlett_co
JWT_SECRET=replace_with_long_random_secret
PAYSTACK_SECRET_KEY=your_paystack_secret_key
CLIENT_URL=http://localhost:5173
PORT=5000
```

4. Start backend:

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

## 3) Frontend Setup

1. Go to frontend:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Optional API override (default is already localhost backend):

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

4. Start frontend:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`.

## 4) Main Routes

### Frontend

- `/` Home
- `/shop` Shop
- `/cart` Cart + Paystack checkout
- `/account` Register/Login/Profile
- `/admin` Admin dashboard (create products + inventory updates)

### Backend API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin, multipart image upload)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `GET /api/inventory` (admin)
- `PUT /api/inventory/update` (admin)
- `POST /api/paystack/initialize` (auth required)
- `POST /api/paystack/verify` (auth required)

## 5) Quick Functional Test

1. Register a user in Account page.
2. In DB, set this user `is_admin = 1`.
3. Log in again.
4. Open Admin page and create a product.
5. Open Shop and add product to cart.
6. Open Cart and checkout with Paystack.
7. After Paystack redirect, Cart auto-verifies payment and creates the order.

## Notes

- Product images are stored in `Backend/uploads` and served from `/uploads`.
- Current frontend cart uses localStorage; backend cart APIs are scaffolded for extension.
- Mobile folder is scaffold-only for future app implementation.
