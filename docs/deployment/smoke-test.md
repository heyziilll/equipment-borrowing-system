# Smoke Test Report — Equipment Borrowing System

## 1. Application Information

**Project:** Equipment Borrowing System (EBS)  
**Hosting:** Render  
**Live URL:** https://equipment-borrowing-system-demo.onrender.com/  
**Branch:** development  
**Deployed Commit:** f6f0d79f  
**Test Date:** December 18, 2026  
**Test Data:** Fictional accounts and reservation details only.

## 2. Health Endpoint Test

**URL:**  
https://equipment-borrowing-system-demo.onrender.com/health

**Observed Response:**

```json
{
  "application": "Equipment Borrowing System",
  "status": "ready",
  "checks": {
    "database": "connected",
    "authenticationConfig": "ready",
    "adminAccount": "present"
  }
}
```

**HTTP Status:** 200  
**Result:** PASS  
**Evidence:** `docs/deployment/evidence/health-check-http.txt`

## 3. Protected API Test

**Endpoint:**  
GET `/api/auth/me`

**Expected:** Unauthenticated requests must not access protected account information.

**Actual HTTP Status:** 401 Unauthorized  
**Result:** PASS  
**Evidence:** `docs/deployment/evidence/protected-api-unauthenticated-http.txt`

## 4. Browser Smoke Tests

The EBS team tested the existing public deployment using fictional account and reservation information.

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Fresh student/faculty registration | Account registration succeeds | Registration available without admin approval | PASS |
| Institutional email verification | Verification succeeds | Institutional email verification required before sign-in | PASS |
| Login | User accesses assigned account | Successful account access during team testing | PASS |
| Equipment reservation | Request submitted successfully | Previously successful during team testing | PASS |
| Staff reservation approval | Reservation status is updated | Staff approval workflow tested | PASS |
| Logout | Protected access is denied after logout | Logout workflow tested | PASS |

**Evidence:** Existing EBS team test screenshots should be included in `docs/deployment/evidence/`.

## 5. Database and Authentication Checks

| Check | Actual Result | Status |
|---|---|---|
| Database connection | Connected according to live health endpoint | PASS |
| Authentication configuration | Ready according to live health endpoint | PASS |
| Admin account | Present according to live health endpoint | PASS |
| Local MySQL session creation | Session record successfully saved | PASS |
| Local session persistence after restart | User remained authenticated after restart | PASS |
| Logout endpoint | HTTP 204 | PASS |

**Production Session Note:** The new database-backed session implementation was successfully tested in the local `act13-review` branch. Its deployment and persistent-session behavior on the existing Render service have not yet been independently verified.

## 6. Summary

The existing public Equipment Borrowing System is accessible through its Render HTTPS URL.

The live health endpoint returned a ready status, with the database connected, authentication configuration ready, and administrator account present.

The EBS team also completed the existing registration, institutional email verification, login, equipment reservation, staff approval, and logout checks.

The new database-backed session implementation and dependency security updates were committed to the `act13-review` branch. Local session persistence after an application restart was verified successfully.

The separate signed clean-clone test record and production verification of the new session implementation remain part of the final Act 1.3 evidence and deployment work.
