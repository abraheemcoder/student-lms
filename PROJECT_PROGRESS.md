# Student LMS API — Project Progress

> **Project:** Student LMS API  
> **Package:** `student-lms-api`  
> **Root folder:** `Project_01 - Student lms`  
> **Backend:** Node.js, Express 5, MongoDB, Mongoose  
> **Architecture:** Modular Monolith  
> **API prefix:** `/api/v1`  
> **Current phase:** Backend Foundation & Authentication  
> **Today's target:** Complete core backend features and Postman testing before 4:00 AM.  
> **Frontend:** Planned for tomorrow.

---

## 1. Project Overview

The Student LMS API is the backend for a Learning Management System.

The initial implementation focuses on:

- Student registration and authentication.
- Email verification using OTP.
- Password management.
- Admin and trainer role management.
- Assignment creation.
- Secure API authorization.

The frontend will be developed separately after the initial backend features are implemented and tested.

## 2. Technology Stack

### Backend

- Node.js
- Express 5
- JavaScript (ES Modules)

### Database

- MongoDB
- Mongoose

### Validation and Security

- Zod
- Argon2id
- jose (JWT)
- Helmet
- CORS
- express-rate-limit

### Email

- Nodemailer
- SMTP

### Logging

- Pino
- pino-http

### Development Tools

- ESLint
- Prettier
- Git and GitHub
- Postman

## 3. Current Project Foundation

### Configured or present in uploaded project

- [x] Node.js project initialized.
- [x] ES Modules enabled.
- [x] Package name set to `student-lms-api`.
- [x] Production dependencies declared.
- [x] Development dependencies declared.
- [x] `package-lock.json` present.
- [x] Development and production scripts configured.
- [x] Prettier configuration created.
- [x] ESLint flat configuration created.
- [x] `.gitignore` created.
- [x] `.env.example` created.
- [x] Git repository initialized.
- [x] Initial project folders created.

### Foundation issues still requiring correction

- [ ] Fix `format:check` script (`prettier --check .`).
- [ ] Remove `PROJECT_PROGRESS.md` from `.gitignore`.
- [ ] Rename `src/shared/utilis/` to `src/shared/utils/`.
- [ ] Verify lint and formatting commands.
- [ ] Verify actual `.env` configuration locally.
- [ ] Verify MongoDB connectivity.
- [ ] Implement and review application source files.

**Important:** Configuration files and folders being present does not mean the application is implemented or working.

## 4. Application Architecture

Planned modular structure:

```text
src/
├── config/
│   ├── env.js
│   ├── database.js
│   └── cors.js
│
├── modules/
│   ├── auth/
│   ├── users/
│   ├── assignments/
│   └── submissions/
│
├── middlewares/
│   ├── authenticate.js
│   ├── authorize.js
│   ├── validate-request.js
│   ├── not-found.js
│   └── error-handler.js
│
├── routes/
│   └── index.js
│
├── shared/
│   ├── constants/
│   ├── errors/
│   ├── responses/
│   ├── services/
│   └── utils/
│
├── app.js
└── server.js
```

Each module should separate:

- Model: database structure and indexes.
- Validation: request validation.
- Service: business logic.
- Controller: HTTP request and response handling.
- Routes: endpoint definitions and middleware.

## 5. User Roles and Permissions

Three roles:

| Role | Permissions |
|---|---|
| Student | Register, verify email, log in and use student features. |
| Trainer | Create and manage their own assignments and review their submissions. |
| Admin | Manage users, promote students to trainers and manage all assignments and submissions. |

Security rules:

- Public signup always creates a student.
- A user cannot choose their role during signup.
- The initial admin is created through a secure seed script.
- Only admins can promote students to trainers.
- Only trainers and admins can create assignments.
- Authorization must be enforced by the backend.

## 6. Today's Development Sprint

### Feature 1 — MongoDB and User Model

Status: NOT STARTED

- [ ] Validate environment variables.
- [ ] Connect Express application to MongoDB.
- [ ] Create User Mongoose model.
- [ ] Define username/full name and email fields.
- [ ] Define password hash field.
- [ ] Define role field.
- [ ] Define email verification status.
- [ ] Configure database indexes.
- [ ] Review model and test database connection.

### Feature 2 — Student Signup

Status: NOT STARTED

- [ ] Create signup validation using Zod.
- [ ] Validate required fields.
- [ ] Validate email format.
- [ ] Validate password requirements.
- [ ] Check duplicate email.
- [ ] Hash password using Argon2id.
- [ ] Create student in MongoDB.
- [ ] Set email verification status to false.
- [ ] Return safe user information.
- [ ] Test signup through Postman.

### Feature 3 — Email Verification Using OTP

Status: NOT STARTED

- [ ] Generate cryptographically secure OTP.
- [ ] Hash OTP before storing it.
- [ ] Store OTP expiration.
- [ ] Separate OTP purposes.
- [ ] Configure Nodemailer.
- [ ] Send verification OTP through email.
- [ ] Validate submitted OTP.
- [ ] Enforce OTP expiration.
- [ ] Prevent OTP reuse.
- [ ] Implement resend OTP with rate limiting.
- [ ] Mark user email as verified.
- [ ] Test successful and unsuccessful verification.

### Feature 4 — Student Login

Status: NOT STARTED

- [ ] Create login validation.
- [ ] Validate email and password.
- [ ] Find user in MongoDB.
- [ ] Verify email verification status.
- [ ] Compare password using Argon2id.
- [ ] Generate JWT using jose.
- [ ] Return safe user information and access token.
- [ ] Test invalid credentials and successful login.

### Feature 5 — Forgot and Reset Password

Status: NOT STARTED

- [ ] Create forgot-password validation.
- [ ] Request password-reset OTP.
- [ ] Generate and hash reset OTP.
- [ ] Store OTP with expiration and attempt limits.
- [ ] Send reset OTP through email.
- [ ] Verify reset OTP.
- [ ] Validate new password.
- [ ] Hash new password using Argon2id.
- [ ] Update password in MongoDB.
- [ ] Prevent OTP reuse.
- [ ] Test password reset and login with new password.

### Feature 6 — Initial Admin Creation

Status: NOT STARTED

- [ ] Create secure admin seed script.
- [ ] Read admin details from environment variables.
- [ ] Validate admin input.
- [ ] Hash admin password.
- [ ] Create admin user.
- [ ] Prevent duplicate admin creation.
- [ ] Verify admin can log in.
- [ ] Test seed script.

### Feature 7 — Promote Student to Trainer

Status: NOT STARTED

- [ ] Create admin-only promotion endpoint.
- [ ] Authenticate requester.
- [ ] Authorize admin role.
- [ ] Validate target user ID.
- [ ] Find target student.
- [ ] Prevent invalid role transitions.
- [ ] Update student role to trainer.
- [ ] Return safe user information.
- [ ] Test admin and non-admin access.

### Feature 8 — Trainer Creates Assignment

Status: NOT STARTED

- [ ] Create Assignment Mongoose model.
- [ ] Define assignment validation using Zod.
- [ ] Define title and description.
- [ ] Define instructions and deadline.
- [ ] Define assignment lifecycle status.
- [ ] Implement assignment creation service.
- [ ] Store trainer as assignment creator.
- [ ] Protect assignment creation endpoint.
- [ ] Allow trainers and admins only.
- [ ] Test successful and unsuccessful requests.

## 7. Initial API Endpoint Plan

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/signup` | Public |
| POST | `/api/v1/auth/verify-email` | Public |
| POST | `/api/v1/auth/resend-otp` | Public |
| POST | `/api/v1/auth/login` | Public |
| POST | `/api/v1/auth/forgot-password` | Public |
| POST | `/api/v1/auth/reset-password` | Public |
| POST | `/api/v1/auth/change-password` | Authenticated |
| PATCH | `/api/v1/admin/users/:userId/promote-to-trainer` | Admin |
| POST | `/api/v1/assignments` | Trainer/Admin |

## 8. Security Requirements

- [ ] Passwords must never be stored in plaintext.
- [ ] Use Argon2id for password hashing.
- [ ] Never store plaintext OTPs in the database.
- [ ] Enforce OTP expiration and attempt limits.
- [ ] Prevent OTP reuse.
- [ ] Keep JWT secrets outside source code.
- [ ] Validate environment variables at startup.
- [ ] Validate incoming API requests.
- [ ] Implement authentication middleware.
- [ ] Implement role-based authorization.
- [ ] Avoid exposing sensitive user information.
- [ ] Use appropriate rate limits.
- [ ] Protect admin operations.
- [ ] Never commit `.env` or real secrets.

## 9. Postman Testing Plan

Automated testing is deferred initially. Manual API testing through Postman is the first testing milestone.

### Authentication

- [ ] Signup with valid data.
- [ ] Signup with missing fields.
- [ ] Signup with invalid email.
- [ ] Signup with weak password.
- [ ] Signup with duplicate email.
- [ ] Verify email with correct OTP.
- [ ] Verify email with incorrect OTP.
- [ ] Verify email with expired OTP.
- [ ] Resend OTP.
- [ ] Login with correct credentials.
- [ ] Login with incorrect credentials.
- [ ] Login before email verification.
- [ ] Request password reset.
- [ ] Reset password with valid OTP.
- [ ] Reject expired or reused reset OTP.
- [ ] Login with new password.

### Admin and Trainer

- [ ] Create initial admin.
- [ ] Admin login.
- [ ] Promote student to trainer.
- [ ] Reject promotion by student.
- [ ] Reject promotion by trainer.
- [ ] Reject invalid target user ID.

### Assignments

- [ ] Create assignment as trainer.
- [ ] Create assignment as admin.
- [ ] Reject assignment creation by student.
- [ ] Reject unauthenticated request.
- [ ] Reject invalid assignment data.

## 10. Later Development

These features are planned after the initial sprint:

- Assignment listing and details.
- Assignment editing and archiving.
- Student assignment submissions.
- Source code URL and live demo URL.
- Trainer submission review.
- Admin submission review.
- Approval and rejection with written feedback.
- Submission permissions and ownership checks.
- Audit history for important assignment changes.
- Automated backend testing.
- API documentation.
- Deployment and production configuration.

## 11. Frontend Plan

Target: Tomorrow, after the initial backend API is implemented and manually tested.

Planned frontend stack:

- React
- TypeScript
- Tailwind CSS
- Axios
- React Hook Form
- Zod

Initial frontend features:

- Student signup.
- Email verification.
- Login.
- Forgot password.
- Password reset.
- Student dashboard.
- Trainer dashboard.
- Admin dashboard.

## 12. Development Rules

1. Implement one feature at a time.
2. Understand the execution flow before writing code.
3. Keep controllers thin and business logic in services.
4. Validate incoming data.
5. Handle errors consistently.
6. Protect sensitive data.
7. Review code before marking a feature complete.
8. Test endpoints with Postman.
9. Fix failed tests before moving forward.
10. Update this document after every feature is implemented and reviewed.

**Completion rule:** A feature is only marked COMPLETE after its implementation, code review and required manual tests have passed.

---

## Current Overall Status

**Foundation:** Configured, but review corrections and verification are pending.

**Authentication:** Not implemented.

**Email verification:** Not implemented.

**Admin and trainer management:** Not implemented.

**Assignment creation:** Not implemented.

**Postman testing:** Not started.

**Frontend:** Planned for tomorrow.
