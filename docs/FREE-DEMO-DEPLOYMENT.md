# Free public class demo deployment

This setup publishes a **public demo**, not a private or production campus system. Anyone with the URL can reach it. `noindex` asks compliant search engines not to list it; it does not restrict access or guarantee the site will stay out of search results. Use fictional names, IDs, emails, and borrowing details only.

The blueprint targets a free Render web service and a fresh TiDB Cloud Starter database. Provider plans, quotas, signup requirements, and availability can change. Continue only if both providers let you stay at **$0**: do not enable paid capacity, overages, or billing upgrades. If a payment method or paid tier is required, stop and choose another option rather than approving a charge. See the current [Render free-instance limits](https://render.com/docs/free) and [TiDB Cloud Starter pricing and quotas](https://www.pingcap.com/tidb-cloud-starter-pricing-details/).

For this Render account, the Hobby workspace currently shows no card on file and no unbilled charges. Keep it that way. Render's free web service has monthly usage allowances; with no payment method, Render suspends free services if included bandwidth is exceeded and stops new builds if pipeline minutes run out. TiDB Cloud Starter's Free instances are throttled when their monthly free quota is exhausted. Do not switch a TiDB instance to Scalable or add a billing method.

## 1. Create a fresh TiDB database

1. Create a TiDB Cloud Starter cluster, selecting a region supported by the free tier and convenient for your demo.
2. Create a database user and note the connection host, port, username, password, and database name using TiDB's connection instructions. Do not reuse your local database, `.env`, or campus data.
3. Use TiDB's SQL editor to run `database/schema.sql` against the fresh cluster. The script creates the `ebs_db` database; set `DB_NAME` to `ebs_db` unless you deliberately change the schema script's database name.
4. Confirm it is a **Free instance**, not Scalable, and has no paid-overage or autoscaling option enabled. The current published Starter free quota is 5 GiB row storage, 5 GiB columnar storage, and 50 million Request Units per eligible instance each month; a Free instance is throttled when its free quota is exhausted.

## 2. Create the Render service

1. Push the project to a GitHub repository and ensure the `development` branch contains `render.yaml`.
2. In Render, choose **New → Blueprint**, connect the repository, and select `development`. The blueprint builds the client and starts the app on the free web-service plan. Keep the workspace on Hobby and do not add a payment method, select a paid compute plan, or raise the build-pipeline spend limit.
3. Supply the database values requested by the blueprint (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`). Keep `DB_PORT=4000` for TiDB Cloud Starter unless TiDB's connection details specify otherwise. TLS is enabled with certificate verification.
4. Supply new demo-only administrator values:
   - `EBS_ADMIN_EMAIL`: a fictional email address in a valid format.
   - `EBS_ADMIN_ID_NUMBER`: a fictional ID from 3 to 40 characters.
   - `EBS_ADMIN_PASSWORD`: a unique password with at least 16 characters. Save it privately; it is not included in the repository.
5. Keep `NODE_ENV=production`, `EBS_DEMO_MODE=true`, `VITE_EBS_DEMO_MODE=true`, and `DB_SSL=true`. The blueprint generates a `JWT_SECRET`. Do not add SMTP credentials for this demo.
6. Wait for the deployment to finish, then check the service's `/health` page. It should report `ready` after the schema is loaded and the seed step has created the administrator.

The start command runs `npm run seed` before starting Express. The seed script is idempotent and only creates the initial administrator if it is absent; it does not reset an existing admin password. Keep this database dedicated to the demo.

## Demo behavior and limitations

- Without SMTP, registration and password-reset links are displayed in the app. A demo administrator can also share account setup links from Administration. Treat these links and temporary passwords as credentials.
- Use a fabricated email with the required suffix (`@my.cspc.edu.ph` for student accounts, `@edu.ph` for faculty accounts). The demo does not deliver email.
- Free Render services can sleep when idle and take time to wake up. Current Render Hobby allowances include 750 free instance hours, 5 GB of bandwidth, and 500 build-pipeline minutes per month; reaching limits may suspend the service or prevent builds. Free-tier limits and database availability can change.
- Demo data is public to anyone who can reach the app. Do not enter real campus data, real identities, actual credentials, or personal information. Do not use this deployment for operational borrowing.
- `noindex` is only a request to search engines; it is not access control. The free app and database are not a production security, privacy, backup, or availability setup.
- Review current provider pricing and usage limits periodically. If either account would incur a charge, suspend or remove the demo service through the provider dashboard.

Do not commit `.env`, database credentials, admin passwords, or other secrets, and do not send them in chat.
