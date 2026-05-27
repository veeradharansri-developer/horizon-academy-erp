# Smart School Management System (Horizon Academy ERP)

Horizon Academy is a modern, responsive, and feature-rich School Management ERP designed for institutions serving standards from 1st to 10th. It features a premium blue-and-white education design theme, dark mode support, and an automated backend fallback system.

---

## Technical Architecture & Directories

The workspace is structured as a decoupled monorepo:

*   **`backend/`**: Express.js server exposing REST APIs for users, attendance, homework, grades, and admissions. Connecting to MongoDB using Mongoose, featuring an automatic fallback to an in-memory database if MongoDB is not running locally.
*   **`frontend/`**: Next.js (App Router) + React + Tailwind CSS client-side portal, offering role-based portals for Admins, Teachers, Students, and Parents, plus public marketing pages.

---

## Dynamic Role Dashboards

1.  **Admin Console**: Analytical graphs showing attendance, student counts, classrooms directory, approval levers for admissions form logs, and announcement editors.
2.  **Teacher Board**: Attendance checklists to mark student presence, assignment creators to upload homework, and score injectors to publish marks.
3.  **Student Portal**: Interactive calendars (timetables), homework lists, exam grade grids, present logs list, and a floating AI Chatbot assistant.
4.  **Parent Portal**: Tracking children's school indicators (marks, attendance logs), homework progress, and tuition ledger fee accounts.

---

## Credentials for Testing

To make reviewing the dashboards extremely simple, clicking the selector tabs on the **Portal Login** page will automatically populate the credentials:

| Role Tab | Test Username / Email | Test Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Student** | `student.amit@school.com` | `password123` | Amit Kumar's Grade 5 dashboard, homework tracker, AI chatbot. |
| **Teacher** | `teacher.math@school.com` | `password123` | Mrs. John Doe's mathematics classes, marks, and attendance checker. |
| **Parent** | `parent.rajesh@gmail.com` | `password123` | Mr. Rajesh Kumar's view of Amit Kumar's records and fee panels. |
| **Admin** | `admin@school.com` | `password123` | Global analytics charts, user creations, admissions, announcements. |

---

## Deployment & Running Instructions

### 1. Run the Backend Server

The backend runs on port `5000` by default. It connects to MongoDB if available, but if MongoDB is offline, it **automatically runs in In-Memory Mock Mode** without crashing, allowing full ERP workflows right out of the box.

```bash
cd backend
npm install
npm start
```

*(Optional: If MongoDB is active and running locally on your system, you can run `npm run seed` first to populate the collections before starting the server).*

### 2. Run the Frontend Dev Server

The frontend runs on port `3000` by default.

```bash
cd frontend
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser to experience the platform.
