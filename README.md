# Claude Code + Model Workbench

A cloud development workspace with Claude Code CLI and a separate browser-based chat playground for OpenAI-compatible model APIs.

## Start the model playground

1. Add `OPENAI_BASE_URL` and `OPENAI_API_KEY` as **Codespaces Secrets**. Optionally add `OPENAI_MODEL`. Never commit a real API key.
2. Restart the Codespace after changing secrets.
3. Run:

   ```bash
   npm run workbench
   ```

4. Open the forwarded **port 3000**. Keep its visibility **Private**.

Detailed configuration and compatibility notes: [workbench/README.md](workbench/README.md).

## Claude Code

The existing Claude Code CLI setup remains available. Run `claude` in the terminal and follow its supported sign-in/API configuration. The custom OpenAI-compatible endpoint used by the Model Workbench is not automatically applied to Claude Code.

## Manual Codespaces usage

Click **Code → Codespaces → Create codespace on feature/multi-model-workbench**.

## Important limitations

The Model Workbench currently supports text chat through `/v1/models` and `/v1/chat/completions`. It does not yet execute tools, edit files, run shell commands, or provide a multi-step coding agent. Provider compatibility must be verified against its documentation and a live test.
