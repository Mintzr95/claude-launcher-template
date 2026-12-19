# Model Workbench

A small browser chat UI for providers exposing the OpenAI-compatible API routes:

- `GET /v1/models`
- `POST /v1/chat/completions`

The API key is read only by the Node server from the environment. It is never embedded in browser code or committed to Git.

## Configure in GitHub Codespaces

The workbench is preconfigured to use the endpoint supplied for this project:

- `OPENAI_BASE_URL=https://bansos.gratis/v1`
- `OPENAI_API_KEY`: add your private key as a Codespaces Secret.
- `OPENAI_MODEL` (optional): a model ID returned by the provider's models endpoint.

Add the key under **Repository Settings → Secrets and variables → Codespaces** (or your user Codespaces secrets). Never paste a real key into a source file, commit, chat message, or screenshot. After adding/changing a secret, restart the Codespace so the environment receives it.

You can override `OPENAI_BASE_URL` in Codespaces Secrets if the provider documents a different compatible base URL.

## Run

```bash
npm run workbench
```

Open the forwarded port 3000 in Codespaces. Keep the port visibility **Private**.

## Provider compatibility

The endpoint has been configured, but its live compatibility has not yet been verified. It must support the two routes above and Bearer-token authentication. If `/models` or `/chat/completions` returns an error, the provider may use a different API format, require extra headers, or expose different model IDs; an adapter will then be needed. This first version does not claim Anthropic-native API compatibility.

## Scope and safety

This is currently a text-chat playground. It does not execute model tool calls, edit project files, run shell commands, or provide a coding agent. Use the existing Claude Code terminal separately where its supported Anthropic authentication is configured. Do not expose this server publicly: it has no user login or per-user authorization.
