
# Smoke Test Report — Equipment Borrowing System

## 1. Application Information

Project: Equipment Borrowing System (EBS)

Hosting: Render

Live URL: https://equipment-borrowing-system-demo.onrender.com/

Branch: development

Deployed Commit: f6f0d79f

Test Date: December 18, 2026

## 2. Health Endpoint Test

URL:
https://equipment-borrowing-system-demo.onrender.com/health

Observed Response:

{
  "application": "Equipment Borrowing System",
  "status": "ready",
  "checks": {
    "database": "connected",
    "authenticationConfig": "ready",
    "adminAccount": "present"
  }
}

Result: Response body confirmed through browser.

HTTP Status Code: Pending curl verification.

Evidence: health-check-browser.webp

## 3. Protected API Test

Endpoint:
GET /api/auth/me

Expected: Unauthenticated requests must not access protected account information.

Actual HTTP Status: Pending test.

Result: Pending verification.

Evidence: To be attached.

## 4. Browser Smoke Tests

| Test | Expected Result | Actual Result |
|---|---|---|
| Fresh student/faculty registration | Account registration succeeds | Pending |
| Institutional email verification | Verification succeeds | Pending |
| Login | User accesses assigned account | Pending |
| Equipment reservation | Request submitted successfully | Previously successful; evidence to attach |
| Staff reservation approval | Reservation status is updated | Pending |
| Logout | Protected access is denied after logout | Pending |

## 5. Database and Authentication Checks

Database connection: Connected according to the health endpoint.

Authentication configuration: Ready according to the health endpoint.

Admin account: Present according to the health endpoint.

Persistent authentication after restart: Not yet verified.

## 6. Summary

The deployed application returned a ready status through its health endpoint. Its database connectivity, authentication configuration, and administrator account checks also reported successful results.

A reservation test was previously completed successfully.

The remaining registration, email verification, privileged-role, logout, protected API, and persistence checks must be completed and supported with actual evidence before final submission.
