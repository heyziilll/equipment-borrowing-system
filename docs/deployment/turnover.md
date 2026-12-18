
# TURNOVER NOTE — Equipment Borrowing System

Written: December 18, 2026

## 1. Accounts and Access

The Equipment Borrowing System requires access to the following services:

| Account / Service | Purpose | Account Holder | Transfer Procedure |
|---|---|---|---|
| GitHub | Source code and project documentation | To be confirmed | Transfer repository ownership or invite the next maintainers. |
| Render | Application hosting and deployment | To be confirmed | Transfer service access through authorized team permissions. |
| Managed MySQL Provider | Production database hosting | To be confirmed | Grant authorized database access through the provider. |
| Application URL | Public access to the system | Render-provided URL | Maintain the existing deployment and authorized domain settings. |

The current authorized account holders must be identified before the final handover. Never place account passwords or private credentials in this document.

## 2. Secrets and Environment Variables

Production secrets must be stored in the hosting platform's environment settings and must not be committed to GitHub.

These may include:

- Database host, port, name, username, and password.
- JWT authentication secret.
- Email verification service credentials and configuration, if applicable.
- Other environment variables required by the application.

### Secret Rotation Procedure

1. Identify which secret needs to be replaced.
2. Coordinate the change with the authorized account holder.
3. Generate a new secure secret.
4. Update the corresponding environment variable in Render or the applicable service settings.
5. Redeploy the application if required.
6. Verify the health endpoint and affected application functions.
7. Never commit actual secret values to the repository.

## 3. When the Application Fails

Follow these checks in order:

1. Check the hosting platform's service status page.
2. Open the Render application deployment and runtime logs.
3. Open the application's health endpoint:
   https://equipment-borrowing-system-demo.onrender.com/health
4. Check whether the production database connection is working.
5. Review the hosting environment settings for missing or incorrect variables.
6. Review recent deployment changes and determine whether rollback is necessary.

The health endpoint should report the application as ready, with the required database and authentication checks passing.

## 4. Database Backups and Recovery

The actual managed database provider and its backup configuration must be confirmed before handover.

| Backup Information | Details |
|---|---|
| Database Provider | To be confirmed |
| Backup Command / Method | To be confirmed |
| Backup Storage Location | To be confirmed |
| Backup Frequency | To be confirmed |
| Last Successful Restore Test | To be confirmed |

Before major database changes, ensure that an appropriate backup is available.

Use the database provider's documented backup and restoration procedures. After restoration, verify the database connection and important application functions.

Do not assume that a backup or restore has been tested until actual evidence is available.

## 5. Known Issues

Refer to the Known Issues section in the project's README.md.

Document unresolved deployment, database, authentication, and application problems there. Update the section whenever an issue is resolved or a new verified issue is discovered.

## 6. Recommended Next Steps

The next maintenance team should:

1. Verify the Render deployment configuration, database provider, and production environment variables.
2. Review the latest GitHub changes, application documentation, and smoke-test results.
3. Verify database backups and perform a restore test using the provider's documented procedure.

## 7. Handover Reminder

This turnover note is intended to guide the next maintainer in accessing, operating, troubleshooting, and maintaining the Equipment Borrowing System.

All details marked "To be confirmed" must be verified with the authorized account holders before the final handover.

Never share passwords, database credentials, JWT secrets, or other confidential information through GitHub documentation.
