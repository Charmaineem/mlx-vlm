---
sidebar_label: Video Understanding
sidebar_position: 2
---

# Video Understanding

MLX-VLM also supports video analysis such as captioning, summarization, and more, with select models.

## Supported Models

The following models support video chat:

1. Qwen2-VL
2. Qwen2.5-VL
3. Idefics3
4. LLaVA

With more coming soon.

## Usage Examples

### Command Line
```sh
mlx_vlm.video_generate --model mlx-community/Qwen2-VL-2B-Instruct-4bit --max-tokens 100 --prompt "Describe this video" --video path/to/video.mp4 --max-pixels 224 224 --fps 1.0
```

These examples demonstrate how to use multiple images with MLX-VLM for more complex visual reasoning tasks.