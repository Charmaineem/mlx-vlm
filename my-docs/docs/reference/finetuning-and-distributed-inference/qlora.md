---
sidebar_label: QLoRA
sidebar_position: 3
---

# QLoRA Fine-Tuning

QLoRA (Quantized LoRA) combines a quantized base model with full-precision LoRA adapter layers, enabling fine-tuning with significantly less memory than standard LoRA.

## How It Works

1. Load a quantized model checkpoint (e.g. `4bit`)
2. LoRA adapter layers are added in full precision on top
3. Only the adapter weights are trained — the quantized base stays frozen
4. The resulting adapter is small and fast to deploy

## CLI

```bash
python lora.py \
    --model-path mlx-community/Qwen3-VL-2B-Instruct-4bit \
    --dataset your-dataset-id \
    --batch-size 4 \
    --epochs 2 \
    --learning-rate 2e-4 \
    --lora-rank 16 \
    --lora-alpha 32 \
    --output-path ./qwen3-qlora-adapter.safetensors
```

The only difference from LoRA is using a quantized model path (`-4bit`). Everything else is the same.

## Python API

```python
import argparse
from mlx_vlm.lora import main

args = argparse.Namespace(
    model_path="mlx-community/Qwen3-VL-2B-Instruct-4bit",  # quantized model
    dataset="your-dataset-id",
    split="train",
    dataset_config=None,
    batch_size=4,
    epochs=2,
    learning_rate=2e-4,
    iters=1000,
    steps_per_report=10,
    steps_per_eval=200,
    steps_per_save=100,
    val_batches=25,
    max_seq_length=2048,
    lora_rank=16,
    lora_alpha=32,
    lora_dropout=0.05,
    output_path="./qwen3-qlora-adapter.safetensors",
    adapter_path=None,
    full_finetune=False,
    train_vision=False,
    grad_checkpoint=False,
    grad_clip=None,
    train_on_completions=False,
    gradient_accumulation_steps=1,
    assistant_id=77091,
    image_resize_shape=None,
    custom_prompt_format=None
)

main(args)
```

## Recommended Settings

| Parameter | QLoRA Value | Notes |
|-----------|-------------|-------|
| `--lora-rank` | 16–32 | Higher rank compensates for quantization |
| `--lora-alpha` | 2× rank | e.g. rank 16 → alpha 32 |
| `--learning-rate` | `1e-4` to `2e-4` | Higher than standard LoRA |
| `--lora-dropout` | `0.05` | Helps regularization |

## Tips

- Use a quantized model (`-4bit`) — this is what makes it QLoRA
- Increase `--lora-rank` (16–32) since the base model is compressed
- Higher learning rates work better than with full-precision LoRA
- Combine with `--grad-checkpoint` for very large models