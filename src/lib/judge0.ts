/*
 src/lib/judge0.ts
 TypeScript wrapper for Judge0 public API.
*/

const BASE = import.meta.env.VITE_JUDGE0_BASE_URL || "https://ce.judge0.com";
const RAPIDAPI_HOST = import.meta.env.VITE_RAPIDAPI_HOST || "judge0-ce.p.rapidapi.com";
const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY || "26e7efbed3msh31ab3b83f0173f2p1731d9jsnb9a91d3ee2f0";

export async function createSubmission(params: { source: string; language_id: number; stdin?: string }) {
  const { source, language_id, stdin } = params;
  const url = `${BASE}/submissions?base64_encoded=false&wait=false`;
  const body = { source_code: source, language_id, stdin };

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (RAPIDAPI_KEY && RAPIDAPI_HOST) {
    headers["X-RapidAPI-Host"] = RAPIDAPI_HOST;
    headers["X-RapidAPI-Key"] = RAPIDAPI_KEY;
  }

  const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error("Judge0 createSubmission failed: " + (await res.text()));

  const json = await res.json();
  if (!json.token) throw new Error("Judge0: no token returned");
  return json;
}

export async function getSubmission(token: string) {
  const url = `${BASE}/submissions/${token}?base64_encoded=false`;
  const headers: Record<string, string> = {};

  if (RAPIDAPI_KEY && RAPIDAPI_HOST) {
    headers["X-RapidAPI-Host"] = RAPIDAPI_HOST;
    headers["X-RapidAPI-Key"] = RAPIDAPI_KEY;
  }

  const res = await fetch(url, { method: "GET", headers });
  if (!res.ok) throw new Error("Judge0 getSubmission failed: " + (await res.text()));

  return await res.json();
}

export async function runCode(params: { source: string; language_id: number; stdin?: string }) {
  const { token } = await createSubmission(params);

  for (let i = 0; i < 30; i++) {
    const result = await getSubmission(token);

    if (result.status?.id && result.status.id > 2) {
      return result;
    }
    await new Promise((res) => setTimeout(res, 700));
  }

  throw new Error("Judge0: timeout waiting for result");
}
