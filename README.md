# Claude Code + Model Workbench

A cloud development workspace with Claude Code CLI and a separate browser-based chat playground for the Bansos API endpoint.

## Start the model playground

1. The workbench is preconfigured with `OPENAI_BASE_URL=https://bansos.gratis/v1`.
2. Add your private `OPENAI_API_KEY` as a **Codespaces Secret**. Optionally add `OPENAI_MODEL` with a model ID returned by the provider.
3. Restart the Codespace after changing secrets.
4. Run:

   ```bash
   npm run workbench
   ```

5. Open the forwarded **port 3000**. Keep its visibility **Private**.

Detailed configuration and compatibility notes: [workbench/README.md](workbench/README.md).

## Claude Code

The existing Claude Code CLI setup remains available. Run `claude` in the terminal and follow its supported sign-in/API configuration. The custom endpoint used by the Model Workbench is not automatically applied to Claude Code.

## Manual Codespaces usage

Click **Code → Codespaces → Create codespace on feature/multi-model-workbench**.

## Important limitations

The Model Workbench currently supports text chat through `/v1/models` and `/v1/chat/completions`. The Bansos endpoint has been entered as the default but still needs a live compatibility test after you add your key. The workbench does not yet execute tools, edit files, run shell commands, or provide a multi-step coding agent.
