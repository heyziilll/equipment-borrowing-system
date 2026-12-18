# EQUIPMENT BORROWING SYSTEM
### System Architecture Note
**Project Documentation | Act 1.3 – Deployment, Documentation, and Turnover**

---

## 01 — SYSTEM AT A GLANCE

The Equipment Borrowing System (EBS) is a web-based platform that organizes campus equipment reservations, borrowing approvals, checkouts, and returns.

| Project Detail | Description |
|---|---|
| System Name | Equipment Borrowing System (EBS) |
| Frontend | React |
| Backend | Node.js and Express |
| Database | MySQL |
| Architecture | Client–Server |

## 02 — ARCHITECTURE OVERVIEW

The system is organized into three main layers. Each layer has a specific responsibility and communicates with the other components to complete user requests.

```text
       USERS
         |
         v
  REACT FRONTEND
      (Client)
         |
         v
  EXPRESS BACKEND
      (Server)
         |
         v
    MySQL DATABASE
```

### Architecture Layers

| Layer | Main Responsibility |
|---|---|
| Presentation | Displays pages and accepts user actions through React. |
| Application | Processes requests, handles routes, middleware, and business logic through Express. |
| Data | Stores and retrieves application records using MySQL. |

## 03 — REPOSITORY COMPONENTS

The repository is organized into folders and files that support the system's operation.

| Component | Purpose |
|---|---|
| `client/` | Frontend application and user interface. |
| `server/` | Backend application and server-side functionality. |
| `database/` | Database schema and migration files. |
| `config/` | Application configuration. |
| `docs/` | Project requirements, API information, and user documentation. |
| `app.js` | Main application entry file. |
| `.env.example` | Reference for required environment variables. |

## 04 — REQUEST AND DATA FLOW

The following sequence describes the general communication process:

1. The user performs an action through the React interface.
2. The client sends a request to the Express backend.
3. The backend validates and processes the request.
4. The backend accesses MySQL when stored information is needed.
5. The database returns the requested result.
6. The backend sends a response to the client.
7. The interface displays the result to the user.

## 05 — USER ACCESS AND RESPONSIBILITIES

| User Role | Main Responsibilities |
|---|---|
| Student | Browse equipment, submit reservation requests, and check reservation status. |
| Faculty | Browse equipment and submit borrowing requests according to assigned permissions. |
| Custodian | Review requests, approve or decline reservations, process checkouts and returns, and record damage. |
| Administrator | Manage user accounts, equipment records, reservations, and system activities. |

## 06 — CONFIGURATION AND DEPLOYMENT

The application uses environment-based configuration. The `.env.example` file provides a reference for the settings required to run the application.

Deployment preparation should include:

- Configure the frontend and backend connection.
- Set the required production environment variables.
- Configure the managed MySQL database.
- Keep credentials and sensitive configuration outside the public repository.
- Verify the deployed application and its database connection.
- Perform smoke tests using the deployed application URL.

## 07 — ARCHITECTURE SUMMARY

The Equipment Borrowing System uses a React-based frontend, an Express backend, and a MySQL database. Its client-server structure separates user interaction, application processing, and data storage.

This architecture supports the system's main operations while keeping its major components organized for maintenance and deployment.

---

**Document:** System Architecture Note  
**Project:** Equipment Borrowing System  
**Laboratory:** Act 1.3 – Deployment, Documentation, and Turnover
