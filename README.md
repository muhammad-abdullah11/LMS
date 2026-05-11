

Designed as a high-performance MERN-stack application, **Scholarly LMS** demonstrates advanced implementation of React 19, Vite, and centralized state management. The project focuses on scalability and security, utilizing JWT-based authorization and Bcrypt encryption to protect user data across its multi-role hierarchy. By integrating real-time WebSocket communication and a reactive UI built with Ant Design and Framer Motion, this system solves complex educational workflows through modern software architecture and professional-grade performance optimization.

---

##  Key Features

###  Advanced Role-Based Security
- **Administrator**: Full-spectrum control over departments, courses, and user lifecycle.
- **Teacher**: Dynamic course management, real-time attendance tracking, and streamlined assignment grading.
- **Student**: Immersive learning experience with assignment portals, session tracking, and instant announcements.

###  Professional Workflow Tools
- **Real-Time Ecosystem**: Instant notifications and updates powered by **Socket.io**.
- **Media Management**: Scalable cloud storage integration via **Cloudinary** for diverse educational resources.
- **Academic Dashboard**: Data-driven insights for administrators to monitor system-wide statistics.
- **Attendance & Grading**: Automated tools for teachers to minimize administrative overhead.

---

##  Technology Stack

### Frontend Architecture
- **Core**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Design System**: [Tailwind CSS 4](https://tailwindcss.com/) & [Ant Design](https://ant.design/)
- **Fluid Motion**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: React Context API & Axios

### Backend Infrastructure
- **Runtime**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **Data Layer**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Identity**: JWT (JSON Web Tokens) with Bcrypt hashing
- **Storage & Comms**: [Cloudinary](https://cloudinary.com/) API & [Socket.io](https://socket.io/)

---

##  Architecture Overview

```bash
lms-system/
├── client/                # React Frontend (Vite)
│   ├── src/
│   │   ├── Components/    # UI Building Blocks
│   │   │   ├── Pages/     # Role-specific modules (Admin, Teacher, Student)
│   │   │   ├── Contexts/  # Global Auth & State Management
│   │   │   └── utils/     # Frontend Helper logic
│   │   └── assets/        # Media & Styles
├── server/                # Express Backend API
│   ├── src/
│   │   ├── controllers/   # Business Logic
│   │   ├── models/        # Database Schemas (Mongoose)
│   │   ├── routes/        # API Routing Layer
│   │   ├── middlewares/   # Security & Auth Guards
│   │   ├── sockets/       # Real-time WebSocket Logic
│   │   └── utils/         # Server-side Utilities
```

---

## Rapid Setup Guide

### Prerequisites
- Node.js (v18+)
- MongoDB Instance
- Cloudinary Account (for file uploads)

###  Server Configuration
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize environment:
   ```bash
   cp .env.example .env
   ```
   > *Note: Open `.env` and fill in your MongoDB and Cloudinary credentials.*
4. Start development server:
   ```bash
   npm run dev
   ```

### Frontend Installation
1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run dev
   ```

---

## Security & Environment
This project follows strict security practices. All sensitive keys (Database URLs, API Secrets) are managed via ecosystem-specific environment variables. 

Refer to `server/.env.example` for the required configuration keys. **Never commit your `.env` file to version control.**

---
---

### 👨‍💻 Developed By
**Muhammad Abdullah**  
# NUML-LMS
