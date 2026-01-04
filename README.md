# ExpenseTrack Pro

**Enterprise-Grade Expense Management System**

ExpenseTrack Pro is a robust, full-stack solution designed for efficient expense tracking and team management. Built with a modern architecture, it facilitates multi-tenant support, complex approval workflows, and 
## Technology Stack

The application utilizes a separated client-server architecture within a monorepo structure.

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS, Shadcn UI, Lucide React |
| **Backend** | Node.js, Express, TypeScript |
| **Database** | PostgreSQL, Prisma ORM |
| **Authentication** | JWT (Access + Refresh Tokens), Bcrypt, HttpOnly Cookies |
| **Infrastructure** | Vercel (Frontend), Railway/Render (Backend), Neon (Database) |

## System Architecture

The system is designed as a multi-tenant application where organizations can manage multiple teams.

### Database Schema
The data layer utilizes PostgreSQL managed via Prisma. Key entities include Users, Companies, Expenses, Reports, and Approval Logs.

## Key Features

* **Secure Authentication:** Implementation of industry-standard JWT authentication with refresh token rotation and secure, HTTP-only cookie sessions.
* **Multi-Tenancy:** Architecture supports distinct workspaces for different companies and teams.
* **Role-Based Access Control (RBAC):** Granular permissions for Employees, Managers, and Administrators.
* **Expense Lifecycle Management:** Full CRUD capabilities for expenses with support for receipt attachment and validation.
* **Approval Workflows:** Hierarchical approval systems allowing managers to review, approve, or reject expense reports.
* **Budgetary Control:** Monthly budget configurations with automated tracking and variance analysis.
* **Analytics Dashboard:** Visual representation of spending trends using chart libraries.
* **Type Safety:** Comprehensive TypeScript implementation ensuring type consistency from database to frontend.
