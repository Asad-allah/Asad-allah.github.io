# Assistant Worker (not deployed, not used by the site)

Setup, done by Asadallah (about 10 minutes, free):
1. Create a free Gemini key at https://aistudio.google.com/apikey . Do not paste it in chat or in any file.
2. Create a free Cloudflare account, then from this folder: `npx wrangler login` and `npx wrangler deploy`.
3. Store the key as a secret: `npx wrangler secret put GEMINI_API_KEY` and paste when asked (or Dashboard, Worker, Settings, Variables and Secrets, type Secret).
4. Give the Worker's public URL to Instinct. Not the key.

Test: `node worker/test.mjs` runs offline checks (no key needed).

## Deployed state (Dec 7)
Deployed on Cloudflare (free) as `asad-assistant` at https://asad-assistant.hapepgaffar.workers.dev . The dashboard copy is `index.js` with the knowledge file inlined as a string (same logic). Secret GEMINI_API_KEY and vars ALLOWED_ORIGINS, GEMINI_MODEL are set in the dashboard. Workers Logs and Traces are turned off. When the knowledge file changes, regenerate the bundled copy and redeploy.
