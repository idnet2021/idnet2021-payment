# idnet2021-payment
Mobile-friendly customer and payment management starter for Cloudflare Workers + D1.

## Included
- Admin login (credentials stored as Worker secrets)
- Customer create/edit/delete
- Internet package creation/deletion
- Payment recording and receipt print view
- Monthly arrears list and monthly income report
- Mobile-first interface

## Deploy using Cloudflare Dashboard (phone-friendly)
1. Create a new D1 database named `idnet2021-payment` in Cloudflare dashboard.
2. In the D1 database's SQL console, paste and run all contents of `schema.sql`.
3. Create a Worker named `idnet2021-payment`.
4. In Worker Settings > Bindings, add a D1 database binding named **DB**, selecting the database you created.
5. Add Worker secrets/environment variables: `ADMIN_USERNAME` and `ADMIN_PASSWORD`. Choose a strong password. Do not put these credentials in GitHub.
6. Open the Worker editor and replace its code with the contents of `src/worker.js`. Save and deploy.
7. Open the Worker `workers.dev` URL and sign in.

## GitHub workflow
Create a separate repository, such as `idnet2021-payment`, and upload this folder's files. Keep secrets out of the repository. This starter deploys as a Cloudflare Worker; GitHub stores the source code. Deployment from GitHub can be automated later.

## Notes
- This starter uses a simple username/password login and database-backed sessions. Set secrets before publishing.
- Payments are matched to a billing month. A customer is marked unpaid for a month if no payment record exists for that month.
- Avoid using real customer data until you've reviewed and hardened security, backups, permissions, and privacy compliance.
- Worker cookie is `Secure` and intended for HTTPS.
