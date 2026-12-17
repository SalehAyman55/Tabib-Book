# TabibBook — Doctor Appointment Management System (MERN Stack)

## 1. Overview

**TabibBook** is a full-stack web application designed to streamline medical appointment scheduling between patients and healthcare providers. Built using the **MERN stack (MongoDB, Express.js, React, and Node.js)**, the platform enables patients to browse medical departments, search and filter doctors by specialty, review consultation fees and schedules, and manage their own appointments. Simultaneously, it provides administrators with a dedicated management layer to oversee departments, doctor profiles, and system-wide bookings.

---

## 2. Key Features

- **Secure Authentication:** User registration and login powered by JSON Web Tokens (JWT) with password hashing via `bcrypt`.
- **Role-Based Access Control (RBAC):** Strict backend enforcement separating `user` (patient) and `admin` privileges.
- **Department Management:** Full CRUD operations for medical departments with image upload support (Admin).
- **Doctor Management:** Complete CRUD functionality for doctor profiles (Admin), alongside patient-facing search by name, filtering by department, and pagination.
- **Appointment Scheduling:** Patients can book, view, update, and cancel their own appointments; administrators have full visibility over all appointments.
- **Media Handling:** Image uploads for doctors and departments handled via `Multer`, including file-type and file-size validation.
- **Centralized Error Handling:** Unified Express error-handling middleware returning consistent JSON responses and appropriate HTTP status codes.
- **Protected Frontend Routes:** Client-side route guards in React that restrict unauthorized access and redirect unauthenticated users.
- **Database Seeding:** Automated script (`seed.js`) to populate sample departments, doctors, and demo accounts for rapid testing and evaluation.

---

## 3. Technology Stack

| Layer | Technologies & Libraries |
| :--- | :--- |
| **Frontend** | React 19, Vite, React Router, Bootstrap 5, `jwt-decode`, `react-toastify`, `embla-carousel-react`, `lucide-react` |
| **Backend** | Node.js, Express 5, Mongoose, `jsonwebtoken`, `bcrypt`, `multer`, `cors`, `dotenv`, `nodemon` |
| **Database** | MongoDB |

---

## 4. Project Architecture & Directory Structure

```text
TabibBook/
├── backend/
│   ├── auth/            # JWT authentication and role-based authorization middleware
│   ├── config/          # MongoDB database connection configuration
│   ├── controllers/     # Business logic and request handlers
│   ├── middleware/      # Centralized error-handling middleware
│   ├── models/          # Mongoose schemas (User, Doctor, Department, Appointment)
│   ├── routes/          # RESTful Express API route definitions
│   ├── uploads/         # Static directory for uploaded images (excluded via .gitignore)
│   ├── seed.js          # Database seeding script for demo data
│   └── server.js        # Backend application entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # AuthContext for global session and authentication state
│   │   ├── pages/       # Route-level page views
│   │   └── App.jsx      # Root React component and route definitions
│   └── vite.config.mjs  # Vite build configuration
└── docs/
    ├── API_DOCUMENTATION.md  # Detailed REST API endpoint reference
    └── ERD.md                # Entity-Relationship Diagram and database schema
```

---

## 5. Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **MongoDB** (Local instance or MongoDB Atlas URI)
- **Git**

### Step 1: Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/TabibBook.git
cd TabibBook
```

### Step 2: Install Dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 3: Configure Environment Variables
Create `.env` files in both the `backend` and `frontend` directories based on their respective `.env.example` templates. **Do not commit `.env` files to version control.**

**`backend/.env`**
| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Port for the Express server | `3000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/tabibbook` |
| `SECRET_KEY` | Secret key used to sign and verify JWTs | `your_secure_secret_key` |
| `CLIENT_URL` | Allowed frontend origin for CORS | `http://localhost:5173` |

**`frontend/.env`**
| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base URL of the backend REST API | `http://localhost:3000` |

---

## 6. Running the Application

Open two separate terminal windows to run the backend and frontend servers concurrently:

**Terminal 1 — Backend Server (`http://localhost:3000`)**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend Development Server (`http://localhost:5173`)**
```bash
cd frontend
npm run dev
```

### Optional: Seed Demo Data
To populate the database with 4 sample departments, 5 doctors, and 2 test accounts, run:
```bash
cd backend
node seed.js
```

**Demo Credentials:**
| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `Admin123` |
| **User (Patient)** | `user@example.com` | `User123` |

> **Security Notice:** Remove or update these default credentials before deploying the application to a production environment.

---

## 7. API Overview & Documentation

For full request/response schemas and database modeling, refer to the documentation in the `docs/` directory:
- **API Reference:** [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md)
- **Database Design (ERD):** [`docs/ERD.md`](docs/ERD.md)

### Base API Endpoints
| Base Route | Description |
| :--- | :--- |
| `/user` | User registration and authentication |
| `/doctors` | Doctor CRUD operations, search, filtering, and pagination |
| `/departments` | Medical department CRUD operations |
| `/appointments` | Appointment booking, viewing, updating, and cancellation |
| `/uploads` | Static file serving for uploaded doctor and department images |