# SpotFix – Campus Issue Reporting and Management Platform

SpotFix is a web-based campus issue reporting and management platform that enables students to report infrastructure and maintenance problems and allows administrators to monitor, manage, assign, and track reported issues.

The platform aims to improve communication between students and college administrators through a centralized issue management system.

## Features

### Student
- Student registration and login.
- Submit campus issues with descriptions, categories, locations, and priority levels.
- View personally submitted reports.
- Track issue status updates.
- Access a personalized student dashboard.

### Administrator
- Secure administrator login.
- View and manage all reported issues.
- Update issue statuses.
- Assign issues to departments.
- Monitor issue statistics through dashboard analytics.
- View reports by category and status.

## Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Frontend tooling | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password hashing | bcrypt |
| API communication | Axios |
| Charts | Recharts |
| Icons | Lucide React |

## Project Architecture

SpotFix follows a client-server architecture.

- **Frontend:** React application responsible for the user interface and dashboard interactions.
- **Backend:** Express.js REST API responsible for authentication, issue management, validation, and authorization.
- **Database:** MongoDB stores user accounts and issue information.
- **Authentication:** JWT-based authentication and role-based backend authorization.

## Project Structure

```text
SpotFix/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   ├── package.json
│   └── README.md
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SpotFix
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Copy the variable names from `.env.example` and provide your own configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Do not upload your actual `.env` file or credentials to GitHub.

### 4. Start the Backend

From the `server` directory:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the application at:

`http://localhost:5173`

## Application Workflows

1. A student registers and logs in.
2. The student submits a campus issue.
3. The administrator logs in and views reported issues.
4. The administrator updates the issue status and assigns a department.
5. The student views the updated information in My Reports.
6. Dashboard analytics display issue statistics.

## Issue Statuses

The application supports the following statuses:

- Submitted
- Under Review
- Assigned
- In Progress
- Resolved
- Rejected

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a student |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/issues` | Submit a new issue |
| GET | `/api/issues/my-reports` | View student's reports |
| GET | `/api/issues` | Admin views all issues |
| PATCH | `/api/issues/:id/status` | Update issue status |
| PATCH | `/api/issues/:id/department` | Assign issue department |

Protected endpoints require authentication. Administrator operations require administrator authorization.

## Testing

Manual testing was performed for the following workflows:

- Student registration and login.
- Administrator login.
- Issue submission.
- Student viewing personal reports.
- Administrator viewing all reports.
- Administrator updating issue status.
- Student viewing updated issue status.
- Empty required-field validation.
- Unauthorized student access to administrator API operations.

These workflows were manually checked during development.

**Automated testing:** A dedicated automated test suite has not yet been implemented.

## Known Limitations

- Automated unit and integration tests are not currently included.
- Dashboard updates require page refresh or data re-fetch; real-time push synchronization is not implemented.
- Additional server-side input validation and production security hardening are recommended.
- Frontend dashboard route protection can be improved.

## AI Development Tool – Code0

Code0, the AI development tool provided by Frigga Cloud Labs, was used during project development and review.

Activities performed:

1. **Repository Architecture Analysis:** Reviewed the frontend, backend, database integration, authentication flow, and project structure.
2. **Security and Bug Review:** Identified potential validation, authentication, authorization, and error-handling improvements.
3. **Testing and Workflow Analysis:** Reviewed existing workflows, identified missing automated tests, and prepared manual test scenarios.
4. **Final Submission Readiness Review:** Reviewed environment configuration, sensitive information handling, documentation requirements, and submission preparation.

Code0 provided analysis and recommendations. The findings were reviewed independently, and application workflows were manually checked.

## Screenshots

### 1. SpotFix Landing Page
![Landing Page](screenshots/01-landing-page.png)

### 2. Student Registration and Login
![Student Authentication](screenshots/02-student-authentication.png)

### 3. Student Dashboard
![Student Dashboard](screenshots/03-student-dashboard.png)

### 4. Report an Issue
![Issue Submission](screenshots/04-issue-submission.png)

### 5. My Reports – Issue Status Tracking
![My Reports](screenshots/05-my-reports.png)

### 6. Administrator Dashboard and Analytics
![Admin Dashboard](screenshots/06-admin-dashboard-analytics.png)

### 7. Admin Issue Management
![Admin Issue Management](screenshots/07-admin-issue-management.png)

## Demo Video

Project demonstration video: **Coming soon**

## Future Enhancements

- Automated unit and integration testing.
- Stronger server-side validation.
- Improved frontend route protection.
- Login rate limiting.
- Real-time issue status notifications.
- Enhanced reporting and analytics.

## Author

Developed as a practical MERN stack software development project.

**Project:** SpotFix – Campus Issue Reporting and Management Platform