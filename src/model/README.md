## Model layer (Brain) - MVP placeholder

This directory will host the model client(s) used by the myclaw MVP,
corresponding to the \"Brain\" / model-selection layer in OpenClaw.

Responsibilities (later phases):

- Configure which LLM provider/model to use (OpenAI, Anthropic, local, etc.)
- Expose a simple `generate({ messages })` API used by the agent runtime
- Handle basic retries and error normalization

Initially, we will keep this directory empty and wire it in once the
gateway + agent + CLI skeleton is in place.

