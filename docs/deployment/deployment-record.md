
# Deployment Record — Equipment Borrowing System

Course: CCIT 106
Group: 11
Date: December 18, 2026

## 1. Project Information

Project Name: Equipment Borrowing System (EBS)
Repository: https://github.com/heyziilll/equipment-borrowing-system
Application URL: https://equipment-borrowing-system-demo.onrender.com/

## 2. Deployment Information

Hosting Platform: Render
Service Name: equipment-borrowing-system-demo
Runtime: Node.js
Hosting Plan: Free (as declared in render.yaml)
Deployment Branch: development
Deployed Commit: f6f0d79f
Deployment Date: December 18, 2026
Deployment Time: 12:42 PM (based on previously inspected deployment history; dashboard confirmation remains outstanding).

## 3. Deployment Changes

The latest documented deployment includes:

- Student and faculty registration without administrator approval.
- Required institutional email verification before signing in.
- Updated faculty registration validation.
- Continued staff approval requirements for equipment reservation requests.
- Public demo deployment configuration.

The deployment documentation and latest development branch were reviewed when preparing this record.

## 4. Deployment Configuration

Configuration declared in render.yaml:

Runtime: Node.js
Branch: development
Build Command: npm ci && npm ci --include=dev --prefix client && npm run build
Start Command: npm run seed && npm start
Health Check Path: /health

Production environment configuration includes:

- NODE_ENV=production
- EBS_DEMO_MODE=true
- VITE_EBS_DEMO_MODE=true
- DB_HOST
- DB_PORT
- DB_USER
- DB_PASSWORD
- DB_NAME
- DB_SSL=true
- DB_CONNECTION_LIMIT=5
- JWT_SECRET
- EBS_ADMIN_EMAIL
- EBS_ADMIN_ID_NUMBER
- EBS_ADMIN_PASSWORD

Secret values are not included in this document or the repository.

## 5. Database Configuration

Documented Database Provider: TiDB Cloud Starter
Database Compatibility: MySQL-compatible
Database Name: ebs_db
Database Port: 4000
SSL/TLS: Enabled (DB_SSL=true)

Database Schema: database/schema.sql

The deployment guide instructs the deployment owner to create a fresh TiDB Cloud Starter database and apply database/schema.sql using the provider's SQL Editor.

### Connection Verification

The live application health endpoint returned the following results:

- Application status: ready
- Database: connected
- Authentication configuration: ready
- Admin account: present

The actual provisioned TiDB cluster, Free Starter plan, billing status, account ownership, and backup settings have not been independently verified through the provider dashboard.

## 6. Smoke Test Summary

Health Endpoint:
https://equipment-borrowing-system-demo.onrender.com/health

Observed browser response:
- Application: Equipment Borrowing System
- Status: ready
- Database: connected
- Authentication configuration: ready
- Admin account: present

HTTP status code: Not yet captured through curl.

Reservation Test: Previously completed successfully, according to the group's test update.

Other registration, email verification, login, staff approval, protected-route, and logout checks must be documented using their actual test results in docs/deployment/smoke-test.md.

## 7. Demo Limitations

According to FREE-DEMO-DEPLOYMENT.md:

- The demo does not use SMTP for actual email delivery.
- Registration and password-reset links are displayed in the application.
- Student demo accounts use fabricated institutional-format emails ending in @my.cspc.edu.ph.
- Faculty demo accounts use fabricated institutional-format emails ending in @edu.ph.
- The public demo must only use fictional information.
- The free hosting and database services have usage and availability limitations.

## 8. Rollback Procedure

Before a rollback, identify the last known-good deployment.

The deployment owner must use the Render service's deployment history to select the appropriate previous successful release or commit and follow the available rollback or redeployment procedure.

Previous successful commit: Not yet recorded.
Rollback test: Not yet verified.

Do not perform a rollback during documentation work.

## 9. Deployment Verification Notes

The public HTTPS application was accessed successfully and its health endpoint reported a ready status.

The repository's Render blueprint and free-demo deployment instructions were reviewed.

The remaining dashboard-specific configuration and database-provider account details must be independently confirmed before final handover.

Prepared for the Equipment Borrowing System deployment and turnover documentation.
