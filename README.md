# langchain-malibu-js

LangChain.js chat model provider for [Malibu](https://malibu.tech), an OpenAI-compatible router serving 52+ uncensored, hardware-attested Intel TDX / NVIDIA TEE, and frontier models from `https://api.malibu.tech/v1`.

Get an API key at [malibu.tech/console/keys](https://malibu.tech/console/keys/?ref=ghlangchainjs) (1M free tokens/day on `zai-org/glm-5.3-flash-uncensored`, plus Malibu Plans: Starter Plan, Builder Plan, Pro Plan, Max Plan).

## Install

```bash
npm install @malibu-ai/langchain
```

## Quick Start

```js
import { chatWithMalibu } from "@malibu-ai/langchain";
console.log(await chatWithMalibu("Hello Malibu", { tee: true }));
```

## Links

- API Keys: https://malibu.tech/console/keys/?ref=ghlangchainjs
- Endpoint: `https://api.malibu.tech/v1`
- Agent Skill: https://get.malibu.tech/skill.md
