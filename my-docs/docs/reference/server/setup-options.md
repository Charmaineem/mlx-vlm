---
sidebar_label: Setup & Options
sidebar_position: 1
---

# Setup & Options

Start the server:

```bash
mlx_vlm.server --port 8080

# Preload a model at startup (Hugging Face repo or local path)
mlx_vlm.server --model <hf_repo_or_local_path>

# Preload a model with adapter
mlx_vlm.server --model <hf_repo_or_local_path> --adapter-path <adapter_path>

# With trust remote code enabled (required for some models)
mlx_vlm.server --trust-remote-code

# Enable thinking mode by default for requests that do not override it
mlx_vlm.server --model Qwen/Qwen3.5-4B --enable-thinking
```

## Server Options

| Flag | Description |
|------|-------------|
| `--model` | Preload a model at server startup, accepts a Hugging Face repo ID or local path (optional, loads lazily on first request if omitted) |
| `--adapter-path` | Path for adapter weights to use with the preloaded model |
| `--draft-model` | Speculative drafter path or HF id (e.g. `z-lab/Qwen3.5-4B-DFlash`, `RedHatAI/gemma-4-31B-it-speculator.eagle3`, `google/gemma-4-31B-it-assistant`) — enables speculative decoding for ~2× or higher throughput |
| `--draft-kind` | Drafter family — `dflash` (default), `eagle3`, or `mtp` (Gemma 4) |
| `--draft-block-size` | Override the drafter's configured block size |
| `--host` | Host address (default: `0.0.0.0`) |
| `--port` | Port number (default: `8080`) |
| `--trust-remote-code` | Trust remote code when loading models from Hugging Face Hub |
| `--enable-thinking` | Enable thinking mode by default for requests that do not set `enable_thinking` |
| `--kv-bits` | Number of bits for KV cache quantization (e.g. `8` for uniform, `3.5` for TurboQuant) |
| `--kv-quant-scheme` | KV cache quantization backend (`uniform` or `turboquant`) |
| `--kv-group-size` | Group size for uniform KV cache quantization (default: `64`) |
| `--max-kv-size` | Maximum KV cache size in tokens |
| `--vision-cache-size` | Max number of cached vision features (default: `20`) |
| `--log-level` | Logging level — `DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL` (default: `INFO`) |

You can also set trust remote code via environment variable:

```bash
MLX_TRUST_REMOTE_CODE=true mlx_vlm.server
```

The server provides multiple endpoints for different use cases and supports dynamic model loading/unloading with caching (one model at a time).
