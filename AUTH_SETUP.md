# Authentication and job publishing setup

Lian Portal uses Cloudflare Pages Functions for server-verified sign-in and permissions, D1 for user and co-host accounts and job posts, and R2 for job images. Public visitors and registered users can browse; only the configured administrator and invited co-hosts can publish. Co-hosts can edit only their own posts, while the administrator can edit any post and is the only role that can add or remove co-host accounts. Visitors can register regular user accounts, which are active immediately without email verification; administrator access is configured on the server and cannot be self-assigned.

## Local development

Run `start-dev.cmd` and provide the Gemini API key, administrator email, and a strong administrator password when prompted. The script applies the local D1 migration before starting Wrangler. Open `http://127.0.0.1:8788`; a static-only preview cannot enforce authentication or serve API requests.

Locally registered users and co-hosts created from **Manage Team** are stored in the local D1 database. Account passwords must be at least 12 characters.

## Cloudflare deployment

1. Create the D1 database and R2 bucket:

   ```powershell
   npx wrangler d1 create lian-portal
   npx wrangler r2 bucket create lian-portal-job-images
   ```

2. Replace the placeholder `database_id` in `wrangler.toml` with the D1 database ID from the first command. Keep the configured database and bucket names consistent.
3. Apply the schema and configure server-side secrets:

   ```powershell
   npx wrangler d1 migrations apply lian-portal --remote
   npx wrangler secret put ADMIN_EMAIL
   npx wrangler secret put ADMIN_PASSWORD
   npx wrangler secret put SESSION_SECRET
   npx wrangler secret put GEMINI_API_KEY
   ```

   Use an administrator password with at least 12 characters and a randomly generated `SESSION_SECRET` with at least 32 characters. Never put these values in source control or browser code.
4. Deploy the project as a Cloudflare Pages project using `wrangler.toml`. The `DB` D1 and `JOB_IMAGES` R2 bindings are declared there.

Admin, co-host, and user sessions are signed, HTTP-only cookies that expire after eight hours. User and co-host passwords are stored as salted PBKDF2 hashes. Eight failed sign-in attempts from an IP address trigger a 15-minute lockout. Removing a co-host disables their account but does not unpublish their existing posts.
