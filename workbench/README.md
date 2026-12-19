# Model Workbench

A small browser chat UI for providers exposing the OpenAI-compatible API routes:

- `GET /v1/models`
- `POST /v1/chat/completions`

The API key is read only by the Node server from the environment. It is never embedded in browser code or committed to Git.

## Configure in GitHub Codespaces

Add these under **Repository Settings → Secrets and variables → Codespaces** (or your user Codespaces secrets):

- `OPENAI_BASE_URL`: provider base URL, e.g. `https://api.openai.com/v1` or your provider's documented compatible base URL.
- `OPENAI_API_KEY`: your private API key.
- `OPENAI_MODEL` (optional): a model ID from the provider's models list.

Never paste a real key into a source file, commit, chat message, or screenshot. After adding/changing a secret, restart the Codespace so the environment receives it.

## Run

```bash
node workbench/server.mjs
```

Open the forwarded port 3000 in Codespaces. Keep the port visibility **Private**.

## Provider compatibility

A URL alone does not prove compatibility. The provider must support the two routes above and Bearer-token authentication. Some providers expose different request formats, model IDs, or extra required headers; those need an adapter. This first version does not claim Anthropic-native API compatibility.

## Scope and safety

This is currently a text-chat playground. It does not execute model tool calls, edit project files, run shell commands, or provide a coding agent. Use the existing Claude Code terminal separately where its supported Anthropic authentication is configured. Do not expose this server publicly: it has no user login or per-user authorization.
