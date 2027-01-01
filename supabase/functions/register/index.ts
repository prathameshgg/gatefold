import { createClient } from "npm:@supabase/supabase-js@2";
const admin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { autoRefreshToken: false, persistSession: false } },
);
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};
const reply = (status: number) =>
  Response.json({ created: status === 201 }, { status, headers });
Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response(null, { headers });
  if (request.method !== "POST") return reply(405);
  try {
    if (
      !request.headers.get("content-type")?.startsWith("application/json") ||
      Number(request.headers.get("content-length")) > 2048
    )
      return reply(400);
    const { username, password } = await request.json();
    if (
      typeof username !== "string" ||
      !/^[a-z0-9_]{3,24}$/.test(username) ||
      typeof password !== "string" ||
      password.length < 10 ||
      new TextEncoder().encode(password).length > 72
    )
      return reply(400);
    const { data: allowed, error } = await admin.rpc("gatefold_allow_signup");
    if (error) return reply(503);
    if (!allowed) return reply(429);
    // Reserved, non-deliverable identifiers only. Never accept an email or role.
    const { error: failure } = await admin.auth.admin.createUser({
      email: username + "@users.gatefold.invalid",
      password,
      email_confirm: true,
    });
    if (failure)
      return reply(
        failure.code === "email_exists" || failure.status === 422 ? 409 : 503,
      );
    return reply(201);
  } catch {
    return reply(400);
  }
});
