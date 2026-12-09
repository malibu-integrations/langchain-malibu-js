export const MALIBU_API_BASE = "https://api.malibu.tech/v1";
export const MALIBU_DEFAULT_MODEL = "deepseek/deepseek-v4.1-flash";
export const MALIBU_TEE_MODEL = "deepseek/deepseek-v4.1-flash-uncensored-tee";
export const MALIBU_KEYS_URL = "https://malibu.tech/console/keys/?ref=ghlangchainjs";

export async function chatWithMalibu(prompt, options = {}) {
  const apiKey = (options.apiKey ?? process.env.MALIBU_API_KEY ?? "").trim();
  if (!apiKey) throw new Error(`MALIBU_API_KEY is required (${MALIBU_KEYS_URL})`);
  const baseUrl = (options.baseUrl ?? MALIBU_API_BASE).replace(/\/+$/, "");
  const model = options.model ?? (options.tee ? MALIBU_TEE_MODEL : MALIBU_DEFAULT_MODEL);
  const fetchFn = options.fetch ?? fetch;
  const res = await fetchFn(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }] }),
  });
  if (!res.ok) throw new Error(`Malibu API error (${res.status})`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}
