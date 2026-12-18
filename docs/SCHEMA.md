# EQUIPMENT BORROWING SYSTEM
### Database Schema Documentation
**Act 1.3 – Deployment, Documentation, and Turnover**

---

## 01 — DATABASE PROFILE

| Property | Details |
|---|---|
| Database Name | `ebs_db` |
| Database Engine | InnoDB |
| Character Set | utf8mb4 |
| Collation | utf8mb4_unicode_ci |
| Schema Source | `database/schema.sql` |
| Total Tables | 11 |

The Equipment Borrowing System uses a relational MySQL database to organize user accounts, equipment records, reservations, borrowing transactions, returns, notifications, and audit activities.

## 02 — DATABASE TABLE DIRECTORY

The database contains the following tables:

| Table | Purpose |
|---|---|
| `roles` | Stores the available user roles. |
| `users` | Stores user account and profile information. |
| `auth_tokens` | Stores hashed tokens for email verification and password resets. |
| `categories` | Organizes equipment into categories. |
| `equipment` | Stores equipment details, availability, and condition-related information. |
| `reservations` | Records equipment reservation requests and their statuses. |
| `borrow_transactions` | Tracks approved equipment checkouts and borrowing activities. |
| `returns` | Records returned equipment and its condition. |
| `damage_reports` | Stores reports about damaged equipment. |
| `notifications` | Stores user notifications and read status. |
| `audit_logs` | Records system actions and related activity details. |

## 03 — TABLE RELATIONSHIPS

The database uses primary keys and foreign keys to connect related records.

| Parent Table | Related Table | Relationship |
|---|---|---|
| `roles` | `users` | One role can be assigned to many users. |
| `users` | `auth_tokens` | One user can have multiple authentication tokens. |
| `categories` | `equipment` | One category can contain multiple equipment records. |
| `users` | `equipment` | A user may be recorded as the equipment creator. |
| `equipment` | `reservations` | One equipment record can have multiple reservations. |
| `users` | `reservations` | One borrower can submit multiple reservations. |
| `reservations` | `borrow_transactions` | Each reservation can have one borrowing transaction. |
| `equipment` | `borrow_transactions` | Equipment is referenced in borrowing transactions. |
| `users` | `borrow_transactions` | Users are referenced as borrowers and processors. |
| `borrow_transactions` | `returns` | Each borrowing transaction can have one return record. |
| `returns` | `damage_reports` | A return can have one associated damage report. |
| `users` | `notifications` | One user can receive multiple notifications. |
| `users` | `audit_logs` | User accounts can be referenced as audit actors. |

## 04 — DATABASE DESIGN HIGHLIGHTS

**Account and Access Management**

The `roles` and `users` tables support role-based user accounts. The database defines student, faculty, custodian, and administrator roles.

**Equipment Management**

The `categories` and `equipment` tables organize equipment information, including asset codes, QR codes, quantities, locations, and equipment status.

**Reservation and Borrowing**

The `reservations` and `borrow_transactions` tables maintain the borrowing process, including request status, pickup dates, due dates, and checkout information.

**Returns and Damage Monitoring**

The `returns` and `damage_reports` tables record returned equipment condition, notes, and supporting photo information.

**System Records**

The `notifications` and `audit_logs` tables support user notifications and activity tracking.

## 05 — DATA INTEGRITY AND CONSTRAINTS

The schema uses several database constraints to maintain data consistency:

- Primary keys uniquely identify records.
- Foreign keys connect related tables.
- UNIQUE constraints prevent duplicate values in selected fields.
- NOT NULL constraints require essential information.
- CHECK constraints validate student profile details, equipment quantity, reservation dates, and return condition requirements.
- ENUM fields restrict selected columns to predefined values.
- Indexes support searches and queries involving frequently used fields.
- InnoDB supports relational integrity through foreign key constraints.

## 06 — DATABASE INITIALIZATION

The schema file initializes the database using the following SQL statements:

`CREATE DATABASE IF NOT EXISTS ebs_db;`

`USE ebs_db;`

It then creates the required tables and inserts the initial user roles using `INSERT IGNORE`.

The complete database definition is maintained in:

`database/schema.sql`

## 07 — SUMMARY

The EBS database consists of 11 related tables that support account management, equipment cataloging, reservations, borrowing transactions, returns, damage reporting, notifications, and audit logging.

Its relational structure uses primary keys, foreign keys, constraints, and indexes to organize and maintain application data.

---

**Document:** Database Schema Documentation  
**Project:** Equipment Borrowing System  
**Laboratory:** Act 1.3 – Deployment, Documentation, and Turnover  
**Reference:** `database/schema.sql`
