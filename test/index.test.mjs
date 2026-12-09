import assert from "node:assert/strict";
import test from "node:test";
import { chatWithMalibu, MALIBU_API_BASE } from "../src/index.mjs";

test("chatWithMalibu targets Malibu endpoint", async () => {
  let seen = "";
  const out = await chatWithMalibu("hi", {
    apiKey: "ml_test",
    fetch: async (url) => {
      seen = String(url);
      return new Response(JSON.stringify({ choices: [{ message: { content: "ok" } }] }), { status: 200 });
    },
  });
  assert.equal(out, "ok");
  assert.equal(seen, `${MALIBU_API_BASE}/chat/completions`);
});
