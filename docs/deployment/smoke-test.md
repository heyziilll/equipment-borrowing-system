# Smoke Test Report — Equipment Borrowing System

## 1. Application Information

Project: Equipment Borrowing System (EBS)

Hosting: Render

Live URL: https://equipment-borrowing-system-demo.onrender.com/

Branch: development

Deployed Commit: f6f0d79f

Latest Independent Verification Date: December 22, 2026

## 2. Health Endpoint Test

URL:
https://equipment-borrowing-system-demo.onrender.com/health

Actual HTTP Status: 200 OK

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

Result: PASS. The live health endpoint returned HTTP 200. Database connectivity, authentication configuration, and administrator presence were reported as ready.

Evidence: docs/evidence/health-check-http.txt (HTTP 200 response captured December 22, 2026).

## 3. Protected API Test

Endpoint:
GET /api/auth/me

Expected: Unauthenticated requests must not access protected account information.

Actual HTTP Status: 401 Unauthorized

Observed Response:

{
  "error": "Authentication required."
}

Result: PASS. The live endpoint correctly rejected an unauthenticated request.

Evidence: docs/evidence/protected-api-unauthenticated-http.txt (HTTP 401 response captured December 22, 2026).

## 4. Browser Smoke Tests

The following browser tests were reported as successfully completed by the three project group members using the published Render application.

| Test | Expected Result | Actual Result |
|---|---|---|
| Fresh student/faculty registration | Account registration succeeds | Group-reported PASS; supporting evidence to attach |
| Institutional email verification | Verification succeeds | Group-reported PASS; supporting evidence to attach |
| Student, faculty, and staff login | Users access their assigned accounts | Group-reported PASS; supporting evidence to attach |
| Equipment reservation | Request submitted successfully | Group-reported PASS; supporting evidence to attach |
| Staff reservation approval | Reservation status is updated | Group-reported PASS; supporting evidence to attach |
| Logout | Protected access is denied after logout | Group-reported PASS; supporting evidence to attach |

Note: Browser test results are based on the group's reported testing. Supporting screenshots or other evidence must be attached before final submission.

## 5. Database and Authentication Checks

Database connection: Connected according to the live health endpoint.

Authentication configuration: Ready according to the live health endpoint.

Admin account: Present according to the live health endpoint.

Unauthenticated protected API access: HTTP 401 Unauthorized, independently verified on December 22, 2026.

Persistent authentication after restart: Not yet verified.

## 6. Remaining Verification Items

1. Authentication persistence after application restart.
2. Retesting and documenting DEF-002, the reported timezone issue.
3. Retesting and documenting DEF-001, the registration form user-experience issue.
4. Completing missing actual results and evidence in the manual testing matrix.
5. Verifying database backup and restoration procedures.
6. Recording the last known-good deployment and rollback evidence.
7. Finalizing the deployment audit and clean-clone test.

## 7. Summary

The published Equipment Borrowing System on Render responded successfully to the latest independent health endpoint test with HTTP 200 OK.

The database, authentication configuration, and administrator account checks reported ready status.

The protected account endpoint correctly rejected an unauthenticated request with HTTP 401 Unauthorized.

Student/faculty registration, institutional email verification, student/faculty/staff login, equipment reservation, staff approval, and logout were reported as successfully tested by the project group.

The remaining verification items and supporting evidence must be completed before final Act 1.3 submission.

This report distinguishes independently verified HTTP results from group-reported browser tests. Unverified results are not represented as independently tested.
