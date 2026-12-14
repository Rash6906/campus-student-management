
# 🎓 CampusBloom – Student Registration & Management System

**A modern, responsive student management application built with React.js.**

CampusBloom is a web-based student registration and management application designed to simplify student record handling through an organized dashboard. It allows administrators to register students, manage their information, track attendance, view analytics, and generate student ID cards.

## ✨ Features

### 1. Student Registration
- Register new students with personal and academic details.
- Automatically generate unique student IDs.
- Validate form fields before submission.
- Prevent duplicate email registrations.

### 2. Student Management
- View all registered students.
- Search students by name, ID, or email.
- Filter records by department and status.
- Edit existing student information.
- Delete student records with confirmation.
- Approve pending student registrations.

### 3. Attendance Management
- Mark students as Present or Absent.
- Select attendance dates.
- View attendance percentages.
- Browse previously saved attendance records.
- Export attendance information as CSV.

### 4. Dashboard & Analytics
- View student statistics.
- Display weekly attendance charts.
- Analyze department-wise student distribution.
- Track active and inactive students.
- Identify students with attendance below 75%.

### 5. Student ID Cards
- Generate student ID cards.
- Upload student photographs.
- Display barcode-based student identification.
- Print ID cards or save them as PDF.

### 6. Additional Features
- Light and Dark themes.
- Notification management.
- Responsive interface.
- Local Storage data persistence.
- JSON backup and restore of demonstration data.
- CSV export functionality.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js 18 | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| Vite | Development and build tool |
| Framer Motion | UI animations |
| Recharts | Data visualization |
| Lucide React | Icons |
| Local Storage | Browser-based data persistence |

## 📂 Project Structure

```text
campus-student-management/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js
- npm
- VS Code (recommended)

### Step 1: Clone the repository

```bash
git clone https://github.com/Rash6906/campus-student-management.git
```

### Step 2: Navigate to the project folder

```bash
cd campus-student-management
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### Step 5: Create a production build

```bash
npm run build
```

## 💾 Data Storage

CampusBloom uses browser Local Storage to save student records, attendance, notifications, and application settings.

**Note:** This is a frontend application. It does not currently use a backend database, authentication system, or cloud synchronization. Data is stored locally in the browser.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building reusable React components.
- Understanding props and state management.
- Handling form submissions and validation.
- Implementing CRUD operations.
- Managing application data using Local Storage.
- Creating responsive layouts.
- Displaying information through charts and analytics.

## 👩‍💻 Developer

**Rashmi P P**

Aspiring Software Developer | B.E. Computer Science and Engineering

- **GitHub Profile:** [Rashmi P P](https://github.com/Rash6906)
- **Project Repository:** [CampusBloom – Student Management](https://github.com/Rash6906/campus-student-management)
- **LinkedIn:** [Connect with me](https://lnkd.in/p/dGNwx-as)

---

⭐ If you find this project interesting, feel free to explore the repository!

**Developed as part of Module 2 – Internship Project.**
