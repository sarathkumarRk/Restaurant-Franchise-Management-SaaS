# 🍽️ Restaurant Franchise Management SaaS

A full-stack Restaurant Franchise Management SaaS platform built using **FastAPI**, **React (Vite)**, **MySQL**, and **SQLAlchemy**.

---

# 🚀 Features

## 👤 User Roles

### Franchise Owner
- Manage Franchises
- Manage Branches
- Manage Managers & Employees
- View Branch Revenue
- View Monthly Sales Reports
- Monitor Business Performance

### Branch Manager
- Manage Menu Categories
- Manage Menu Items
- Manage Inventory
- Manage Employees
- Process Customer Orders

### Employee
- View Dashboard
- View Inventory
- Assist Manager

### Customer
- Register & Login
- Browse Menu
- Create Orders
- Stripe Checkout
- View Order History
- View Payment History

---

# 🛠 Tech Stack

## Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Backend
- FastAPI
- SQLAlchemy
- Alembic
- JWT Authentication
- FastAPI Mail

## Database
- MySQL

## Third-Party Integrations
- Stripe Payment Gateway
- Cloudinary
- SMTP Email Service

---

# 📂 Project Structure

```
Restaurant Franchise Management SaaS/

├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── depen/
│   │   ├── database.py
│   │   ├── config.py
│   │   └── main.py
│   │
│   ├── alembic/
│   ├── alembic.ini
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/your-username/restaurant-franchise-management-saas.git

cd restaurant-franchise-management-saas
```

---

# Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

---

# Configure Environment

Copy

```
.env.example
```

to

```
.env
```

Update all required values.

---

# Database Migration

```bash
alembic revision --autogenerate -m "Initial Migration"

alembic upgrade head
```

---

# Run Backend

```bash
uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger UI

```
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 🏗 Architecture

```
React + Vite
      │
      │ REST API
      ▼
FastAPI Backend
      │
      ├── JWT Authentication
      ├── Franchise Management
      ├── Branch Management
      ├── Employee Management
      ├── Menu Management
      ├── Inventory
      ├── Orders
      ├── Payments
      ├── Dashboard
      ├── Email Notifications
      └── Cloudinary Upload
      │
      ▼
MySQL Database
```

---

# 🗄 Database Schema

## User

- id
- name
- email
- hashed_password
- role

---

## Franchise

- id
- franchise_name
- owner_id

---

## Branch

- id
- branch_name
- franchise_id

---

## Employee

- id
- user_id
- branch_id

---

## Menu Category

- id
- name

---

## Menu Item

- id
- category_id
- name
- description
- price
- image_url

---

## Inventory

- id
- branch_id
- menu_item_id
- quantity

---

## Customer Order

- id
- customer_id
- branch_id
- total_amount
- payment_status
- order_status

---

## Order Item

- id
- order_id
- menu_item_id
- quantity

---

## Payment

- id
- order_id
- stripe_payment_id
- amount
- status

---

# 🔗 Integrations

## Stripe

```
STRIPE_SECRET_KEY=your_secret_key
```

---

## Cloudinary

```
CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=
```

---

## Gmail SMTP

```
MAIL_USERNAME=

MAIL_PASSWORD=

MAIL_FROM=

MAIL_SERVER=smtp.gmail.com

MAIL_PORT=587
```

---

# 📖 API Endpoints

## Authentication

```
POST /auth/register

POST /auth/login
```

---

## Franchise

```
GET /franchises

POST /franchises

PUT /franchises/{id}

DELETE /franchises/{id}
```

---

## Branch

```
GET /branches

POST /branches

PUT /branches/{id}

DELETE /branches/{id}
```

---

## Employees

```
GET /employees

POST /employees

PUT /employees/{id}

DELETE /employees/{id}
```

---

## Menu Categories

```
GET /menu-categories

POST /menu-categories

PUT /menu-categories/{id}

DELETE /menu-categories/{id}
```

---

## Menu Items

```
GET /menu-items

POST /menu-items

PUT /menu-items/{id}

DELETE /menu-items/{id}
```

---

## Inventory

```
GET /inventory

POST /inventory

PUT /inventory/{id}

DELETE /inventory/{id}
```

---

## Orders

```
POST /orders

GET /orders

GET /orders/{id}

PUT /orders/{order_id}/status
```

---

## Payments

```
POST /payments/{order_id}/checkout

PUT /payments/{order_id}/complete

GET /payments
```

---

## Dashboard

```
GET /dashboard/owner

GET /dashboard/manager

GET /dashboard/employee

GET /dashboard/branch-revenue

GET /dashboard/monthly-sales-trend
```

---

# 🔐 Authentication

- JWT Token Authentication
- Role-Based Access Control
- Protected Routes

---

# 📊 Reports

- Branch Revenue
- Monthly Sales
- Owner Dashboard
- Manager Dashboard
- Employee Dashboard

---

# 📧 Notifications

- Order Confirmation Email
- Payment Receipt Email
- Monthly Sales Summary Email

---

# 👨‍💻 Developed With

- FastAPI
- React
- SQLAlchemy
- Alembic
- MySQL
- Stripe
- Cloudinary
- Tailwind CSS

---

