// Offline checks of the Worker's guard rails with a fake Gemini. Run: node worker/test.mjs
import fs from "fs";
let src = fs.readFileSync(new URL("./index.js", import.meta.url), "utf8").replace(/^import knowledge.*$/m, 'const knowledge = "KB";');
const mod = await import("data:text/javascript;base64," + Buffer.from(src).toString("base64"));
const env = { GEMINI_API_KEY: "k", GEMINI_MODEL: "m", ALLOW_GEMINI: "1", CHAIN: "none:x", ALLOWED_ORIGINS: "https://asad-allah.com" };
let calls = [];
globalThis.fetch = async (u, o) => { calls.push(JSON.parse(o.body)); return new Response('data: {"candidates":[{"content":{"parts":[{"text":"hi "}]}}]}\n\ndata: {"candidates":[{"content":{"parts":[{"text":"there"}]}}]}\n\n'); };
const req = (b, origin = "https://asad-allah.com", method = "POST") => new Request("https://w/", { method, headers: { Origin: origin }, body: method === "POST" ? (typeof b === "string" ? b : JSON.stringify(b)) : undefined });
let fail = 0; const t = (n, c) => { console.log(c ? "ok  " : "FAIL", n); if (!c) fail++; };
let r = await mod.default.fetch(req({ messages: [{ role: "user", content: "hello" }], section: "work" }), env);
t("streams text", (await r.text()) === "hi there");
t("system has KB + section", calls[0].systemInstruction.parts[0].text.includes("KB") && calls[0].systemInstruction.parts[0].text.includes("section of the site: work"));
r = await mod.default.fetch(req({ messages: [{ role: "user", content: "x" }] }, "https://evil.com"), env); t("blocks other origins", r.status === 403);
r = await mod.default.fetch(req({ messages: [{ role: "user", content: "x" }] }), { ...env, GEMINI_API_KEY: "" }); t("503 without key", r.status === 503);
r = await mod.default.fetch(req("x".repeat(25000)), env); t("413 big body", r.status === 413);
r = await mod.default.fetch(req({ messages: [{ role: "assistant", content: "x" }] }), env); t("needs user last", r.status === 400);
calls = []; await mod.default.fetch(req({ messages: Array.from({ length: 10 }, () => ({ role: "user", content: "y".repeat(2100) })), section: "<script>" }), env);
t("trims turns", calls[0].contents.length === 8); t("trims chars", calls[0].contents[0].parts[0].text.length === 2000); t("bad section -> other", calls[0].systemInstruction.parts[0].text.includes("section of the site: other"));
r = await mod.default.fetch(req(null, "https://asad-allah.com", "GET"), env); t("GET 405", r.status === 405);

// pickKnowledge: only the needed parts of the real knowledge file are sent
const real = fs.readFileSync(new URL("../assistant/knowledge.md", import.meta.url), "utf8");
const pk = (await import("data:text/javascript;base64," + Buffer.from(fs.readFileSync(new URL("./index.js", import.meta.url), "utf8").replace(/^import knowledge.*$/m, 'const knowledge = "KB";') + "\nexport { pickKnowledge };").toString("base64"))).pickKnowledge;
let a = pk(real, ["How can I contact him?"]);
t("contact question is small", a.length < real.length * 0.6 && a.includes("contact@asad-allah.com") && !a.includes("Arabic glossary") && !a.includes("Souccar"));
t("unasked cases shrink", !a.includes("rediscovered its logic") && a.includes("Damascus Governorate"));
a = pk(real, ["Tell me about the Decree 66 land system"]);
t("asked case is full", a.includes("rediscovered its logic") && !a.includes("analysis stage"));
a = pk(real, ["شو بيشتغل؟"]);
t("Arabic adds glossary", a.includes("Arabic glossary") && a.includes("Souccar"));
a = pk(real, ["What projects has he built?"]);
t("projects question gets all cases", a.includes("rediscovered") && a.includes("analysis stage"));
t("ten cases mapped", pk(real, ["x"]).split("\n### ").length === 11);
process.exit(fail ? 1 : 0);
