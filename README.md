# 🎓 InstraPlan — Multi-Role Academic & Deliverable Planning Hub

**InstraPlan** is a modern, high-performance personal planning operating system designed for dual-role academics (Instructors, Master's/PhD Students, Researchers) and busy professionals. It unifies high-level workspace goals, weekly class timetables, flexible task management, and a master monthly calendar under one intuitive, dark glassmorphic interface.

![InstraPlan Screenshot](screenshot_dashboard.png)

---

## 🌟 Key Features

### 1. 🗂️ Multi-Role Workspace Management
- **Role Isolation & Unified View:** Organize tasks, deliverables, and projects under dedicated workspace hats (**Instructor**, **Student**, **Personal**, **Health & Fitness**) or view everything aggregated under **All Workspaces**.
- **Role Manager:** Add, edit, recolor, and organize workspace roles dynamically with custom accent colors and icon presets.

### 2. ⚡ Tasks & Flexible Deliverables
- **Flexible Effort Estimation:** Effort estimation supports granular units (`Minutes`, `Hours`, `Days`, `Weeks`, `Months`) or can be left completely optional.
- **Priority Matrix:** 4-tier Eisenhower priority ranking (`P1 Critical`, `P2 High`, `P3 Medium`, `P4 Low`).
- **Interactive Checklists & Subtasks:** Break complex academic projects into trackable sub-deliverables with visual progress bars.
- **Task Detail Drawer:** Fast right-side slide-over panel for rich note-taking, status updates, and checklist management.

### 3. 🗓️ Master Monthly Calendar
- **Uniform Fixed-Height Grid:** Locked 115px day cells prevent layout shifts.
- **Smart Truncation & Overflow:** Long titles cleanly truncate with ellipsis (`...`), displaying up to 2 items per day with a `+N more...` badge and hover inspect.
- **Strict Semester Date Range Filtering:** Classes strictly respect semester start and end dates (e.g., Aug–Dec 2026 for 1st Semester); past and future terms remain clean.
- **Layer Toggle:** Instantly toggle between pure Task deadlines and Class lecture schedules.

### 4. 📅 Weekly Class Timetable Matrix
- **Hourly Schedule Matrix:** 7:00 AM – 9:00 PM weekly grid with live "Up Next / Ongoing" class indicator chips in the navbar.
- **Multi-Day Recurring Slots:** Add recurring class sessions across multiple days (MWF, TTh, Weekdays) with 1-click presets.
- **Day Task Counters:** Column headers indicate total deliverable count for each day of the week.

### 5. 🎨 Modern Micro-Interactions & UX
- **Floating Edge-Toggle Sidebar:** Clean border-anchored circular toggle pill (`<` / `>`) supporting mini 72px icon rail and expanded navigation without navbar clutter.
- **Toast Notification System:** Instant floating feedback alerts for additions, edits, completions, and network errors.
- **Custom Confirmation Modals:** 100% theme-consistent glassmorphism delete confirmation dialogs replacing browser-native alerts.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Lucide Icons, Vanilla CSS Design System (Glassmorphism, CSS Variables) |
| **Backend API** | Node.js, Express, `cors`, `mysql2/promise` |
| **Database** | MySQL / MariaDB (Laragon local instance: `localhost:3306`, db: `instraplan`) |
| **State Management** | React Context API (`AppContext.jsx`) + Custom Reducers with Optimistic UI |

---

## 📂 Project Architecture

```
InstraPlan/
├── public/                 # Static assets & favicon
├── server/                 # Express REST API & MySQL Pool
│   ├── db.js               # Schema migration & connection pool
│   └── index.js            # REST endpoints (/api/roles, /api/tasks, etc.)
├── src/
│   ├── components/
│   │   ├── layout/         # AppShell, Header, Sidebar, StatusBar
│   │   ├── projects/       # ProjectCard, ProjectForm, ProjectList
│   │   ├── roles/          # RoleManager, RoleNavItem
│   │   ├── schedule/       # WeeklyGrid, ScheduleCard, ScheduleForm
│   │   ├── tasks/          # TaskCard, TaskForm, TaskDetailPanel, SubtaskList
│   │   └── ui/             # Button, Badge, Modal, ConfirmModal, ToastContainer
│   ├── context/            # AppContext, Actions, and State Reducers
│   ├── hooks/              # Custom hooks (useAppContext, etc.)
│   ├── lib/                # API client & date formatting utilities
│   ├── pages/              # RolePage, CalendarPage, TimetablePage
│   ├── index.css           # Core Design Tokens & Glassmorphism Theme
│   ├── App.jsx             # Main Application Routing & Modal State
│   └── main.jsx            # React Root Entry Point
├── package.json
└── vite.config.js
```

---

## 🚀 Quick Start Guide

### Prerequisites
1. **Node.js** (v18+ recommended)
2. **MySQL Server** (e.g. via Laragon, XAMPP, or native MySQL on port 3306 with user `root` and empty password)

### 1. Install Dependencies
```bash
npm install
```

### 2. Initialize Database & Schema
The backend automatically creates the `instraplan` database and all required tables upon starting. You can also run:
```bash
node server/index.js
```

### 3. Start Development Server
Run the frontend client:
```bash
npm run dev
```
Open **`http://localhost:5173/`** in your browser.

---

## 📜 Database Schema Summary

* `roles` — `id`, `name`, `color`, `icon`, `sort_order`
* `projects` — `id`, `role_id`, `name`, `description`, `status`, `start_date`, `end_date`
* `tasks` — `id`, `role_id`, `project_id`, `title`, `description`, `status`, `priority`, `due_date`, `estimated_minutes`, `completed_at`
* `subtasks` — `id`, `task_id`, `title`, `completed`, `sort_order`
* `schedule` — `id`, `role_id`, `title`, `day_of_week`, `start_time`, `end_time`, `location`, `effective_from`, `effective_until`, `notes`

---

## 📄 License
MIT License © 2026 InstraPlan.
