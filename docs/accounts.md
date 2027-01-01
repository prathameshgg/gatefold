# Gatefold accounts

A student can practice offline as a guest or sign in with a username and password. Practice records and planner preferences use a separate browser storage namespace for each Supabase user ID. The original guest keys and optional GitHub connection stay intact. The sidebar and theme are browser preferences. Mock sittings stay local to the active profile.

## Moving existing work

1. Open **Sign in** and choose **Create account**. Save the password in a password manager. There is no email recovery.
2. On the device with your existing answers, choose **Import guest progress**. Confirm only if those attempts are yours. This merges practice history, mastery, positions and planner preferences. The newer dated preference wins.
3. Wait for **Synced** and sign in on your other device. If it has separate guest work, repeat the import there. Identical events merge without counting twice.

The signed-in home page and account panel count unique exam questions. A question counts as solved when its most recent submitted answer is correct. The account panel excludes mocks. Sign-out returns to the original guest view. Browser storage retains each profile’s offline copy, so use separate browser profiles on shared computers.

## Hosting your own instance

1. Create a dedicated Supabase project. Apply the SQL files in [supabase/migrations](../supabase/migrations) in filename order.
2. Deploy [register](../supabase/functions/register/index.ts) as a Supabase Edge Function with JWT verification enabled. It creates users through the Auth admin API using an internal identifier under the reserved .invalid domain. It accepts only usernames and passwords. The registration budget is 12 requests per minute across the project. For larger deployments add per-client abuse controls.
3. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the build environment or an untracked .env.local file. Use the client-facing legacy anon JWT for the function gateway. Keep the service role key inside the Edge Function environment. Without both client settings the app builds in guest mode.
4. Run `npm run build` and serve the generated dist folder over HTTPS. With the production preview running on port 4173, `npm run test:accounts` exercises the account flows against a simulated Supabase endpoint in isolated browser contexts.

Cloud access is enforced by the database. An authenticated session can read, insert and update only its own row. Updates match the previous revision and retry against the latest data when another device writes first. The browser retains unsent edits across reloads and retries while the app is open.
