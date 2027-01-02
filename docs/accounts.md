# Gatefold accounts

A student can practice offline as a guest or sign in with a username and password. Practice records and planner preferences use a separate browser storage namespace for each Supabase user ID. The original guest keys and optional GitHub connection stay intact. The sidebar and theme are browser preferences. Account mock sittings sync automatically and remain available offline.

## Moving existing work

1. Open **Sign in** and choose **Create account**. Save the password in a password manager. There is no email recovery.
2. On the device with your existing answers, choose **Import guest progress**. Confirm only if those attempts are yours. This merges practice history, mastery, positions, mock attempts and planner preferences. The newer dated preference wins.
3. Wait for **Synced** and sign in on your other device. If it has separate guest work, repeat the import there. Identical events merge without counting twice.

The signed-in home page and account panel count unique exam questions. A question counts as solved when its most recent submitted answer is correct. The account panel excludes mocks. Sign-out returns to the original guest view. Browser storage retains each profile’s offline copy, so use separate browser profiles on shared computers.

## Expected 30

Sign in to the same account and open Gatefold online on each device with existing work. Signed-in archive answers, written responses, daily drills and untimed mock answers are included automatically. Use **Import guest progress** for earlier guest work. The original browser records remain available. Only submitted work syncs. Use **Saved responses** to see the earlier submissions for a supplementary question. Regular bank questions use the main practice history.

Earlier versions stored one undated response per supplementary question. Identical legacy copies merge once. Different answers and subsequent retries are preserved. Each question counts once toward topic completion and untimed work never updates a timed score.

## Switching devices during a mock

Choose **Sync now** and wait for **Synced** on the first device. Open **Mock tests** on the other device using the same account. If it was already open, select **Sync now** there too. The original three-hour deadline continues offline and during handoff. Use one device at a time.

Each new sitting receives an independent ID. Older attempts use their original paper and start time. Sync merges independent sittings and retries concurrent writes. For an open attempt the latest answer and review flag for each question win independently. A manual submission locks the report. If two devices submit the same sitting independently, the earlier submission wins. Separate offline starts are kept as separate attempts. Reports and trends are rebuilt from the synced records, including per-question time and answer changes.

## Hosting your own instance

1. Create a dedicated Supabase project. Apply the SQL files in [supabase/migrations](../supabase/migrations) in filename order.
2. Deploy [register](../supabase/functions/register/index.ts) as a Supabase Edge Function with JWT verification enabled. It creates users through the Auth admin API using an internal identifier under the reserved .invalid domain. It accepts only usernames and passwords. The registration budget is 12 requests per minute across the project. For larger deployments add per-client abuse controls.
3. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the build environment or an untracked .env.local file. Use the client-facing legacy anon JWT for the function gateway. Keep the service role key inside the Edge Function environment. Without both client settings the app builds in guest mode.
4. Run `npm run build` and serve the generated dist folder over HTTPS. With the production preview running on port 4173, `npm run test:accounts` exercises the account flows against a simulated Supabase endpoint in isolated browser contexts.

Cloud access is enforced by the database. An authenticated session can read, insert and update only its own row. Updates match the previous revision and retry against the latest data when another device writes first. The browser retains unsent edits across reloads and retries while the app is open.
