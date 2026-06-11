---
sidebar_label: LoRA
sidebar_position: 2
---

# LoRA Fine-Tuning

## Overview

`lora.py` fine-tunes vision language models using Low-Rank Adaptation (LoRA). It uses the MLX trainer backend for efficient training on Apple Silicon and other supported devices.

## Requirements

- Python 3.7+
- `mlx-vlm`, `mlx`, `numpy`, `transformers`, `datasets`, `PIL`

## Trainer Backend

- Efficient training on Apple Silicon (M1/M2/M3/M4+)
- Automatic mixed precision training
- Gradient checkpointing to reduce memory usage
- Gradient accumulation for larger effective batch sizes
- Integration with Hugging Face datasets

## Supported Models

All models are supported (e.g. `Qwen2/3/3.5 VL`, `LLaVA`, `Deepseek-VL(-V2)`, `Mllama`), except `Gemma3n` and `Qwen3 Omni`.

## Dataset Format

The dataset should be a Hugging Face dataset with an `images` column and a `messages` column. The `messages` format must match what your model expects during inference.

### Message Formats by Model

#### Qwen3 / Qwen2 VL
```json
{
    "images": [image1, image2],
    "messages": [
        {
            "role": "user",
            "content": [
                {"type": "image", "image": image1},
                {"type": "text", "text": "What is in this image?"}
            ]
        },
        {
            "role": "assistant",
            "content": [
                {"type": "text", "text": "This image shows a cat sleeping on a couch."}
            ]
        }
    ]
}
```

#### Mllama (Llama-3.2-vision)
```json
{
    "images": [image1],
    "messages": [
        {
            "role": "user",
            "content": [
                {"type": "image", "image": image1},
                {"type": "text", "text": "Describe this image in detail."}
            ]
        },
        {
            "role": "assistant",
            "content": [
                {"type": "text", "text": "The image shows..."}
            ]
        }
    ]
}
```

#### Deepseek-VL-V2
```json
{
    "images": [image1],
    "messages": [
        {
            "role": "<|User|>",
            "content": "<image>\n<|ref|>What is this?<|/ref|>.",
            "images": [image1]
        },
        {
            "role": "<|Assistant|>",
            "content": "This is a detailed response."
        }
    ]
}
```

#### Pixtral / LLaVA
```json
{
    "images": [image1],
    "messages": [
        {
            "role": "user",
            "content": "<image>What is in this image?"
        },
        {
            "role": "assistant",
            "content": "This image shows..."
        }
    ]
}
```

### Dataset Transformation

If your dataset has `question` and `answer` columns, the script will automatically transform it to the appropriate message format (Qwen and DeepSeek only). You can also provide a custom prompt template:

```bash
python lora.py --dataset your_dataset \
    --custom-prompt-format '{"user": [{"type": "image","image":"{image}"}, {"type": "text","text":"{question}"}], "assistant": [{"type": "text","text":"{answer}"}]}'
```

## Arguments

### Model Arguments

| Flag | Description |
|------|-------------|
| `--model-path` | Path to the pre-trained model (default: `mlx-community/Qwen2-VL-2B-Instruct-bf16`) |
| `--full-finetune` | Enable full weight fine-tuning instead of LoRA |
| `--train-vision` | Unfreeze and train the vision modules alongside the language model |

### Dataset Arguments

| Flag | Description |
|------|-------------|
| `--dataset` | Path or Hugging Face dataset identifier (required) |
| `--split` | Dataset split to use (default: `train`) |
| `--dataset-config` | Dataset configuration name (optional) |
| `--image-resize-shape` | Resize images, e.g. `--image-resize-shape 768 768` |
| `--custom-prompt-format` | Custom JSON prompt template for dataset transformation |

### Training Arguments

| Flag | Description |
|------|-------------|
| `--learning-rate` | Learning rate (default: `2e-5`) |
| `--batch-size` | Batch size (default: `4`) |
| `--iters` | Total iterations (default: `1000`) |
| `--epochs` | Number of epochs (overrides `--iters`) |
| `--steps-per-report` | Report loss every n steps (default: `10`) |
| `--steps-per-eval` | Evaluation frequency (default: `200`) |
| `--steps-per-save` | Save checkpoint every n steps (default: `100`) |
| `--val-batches` | Validation batches (default: `25`) |
| `--max-seq-length` | Maximum sequence length (default: `2048`) |
| `--grad-checkpoint` | Enable gradient checkpointing |
| `--grad-clip` | Gradient clipping value |
| `--train-on-completions` | Only compute loss on assistant responses |
| `--gradient-accumulation-steps` | Accumulate gradients over n batches (default: `1`) |
| `--assistant-id` | Token ID for assistant role (default: `77091`) |

### LoRA Arguments

| Flag | Description |
|------|-------------|
| `--lora-rank` | LoRA rank (default: `8`) |
| `--lora-alpha` | LoRA alpha scaling factor (default: `16`) |
| `--lora-dropout` | LoRA dropout probability (default: `0.0`) |

### Output Arguments

| Flag | Description |
|------|-------------|
| `--output-path` | Path to save the trained adapter (default: `adapters.safetensors`) |
| `--adapter-path` | Path to resume training from a saved adapter |

## Examples

### Basic LoRA Training with Qwen3-VL

```bash
python lora.py \
    --model-path mlx-community/Qwen3-VL-2B-Instruct-bf16 \
    --dataset your-huggingface-dataset-id \
    --batch-size 2 \
    --epochs 2 \
    --learning-rate 2e-5 \
    --output-path ./qwen3-lora-adapter.safetensors
```

### LoRA Training with Mllama

```bash
python lora.py \
    --model-path mlx-community/Llama-3.2-11B-Vision-Instruct-bf16 \
    --dataset your-dataset-id \
    --batch-size 1 \
    --epochs 3 \
    --learning-rate 1e-5 \
    --grad-checkpoint \
    --gradient-accumulation-steps 4 \
    --output-path ./mllama-lora-adapter.safetensors
```

### Full Fine-Tuning with Vision Training

```bash
python lora.py \
    --model-path mlx-community/Qwen3-VL-2B-Instruct-bf16 \
    --dataset your-dataset-id \
    --full-finetune \
    --train-vision \
    --batch-size 1 \
    --epochs 1 \
    --learning-rate 5e-6 \
    --grad-checkpoint \
    --output-path ./qwen3-full-finetune.safetensors
```

### Resume Training from Checkpoint

```bash
python lora.py \
    --model-path mlx-community/Qwen3-VL-2B-Instruct-bf16 \
    --dataset your-dataset-id \
    --adapter-path ./qwen3-lora-adapter.safetensors \
    --epochs 2 \
    --learning-rate 1e-5 \
    --output-path ./qwen3-lora-adapter-v2.safetensors
```

### Custom Image Resolution

```bash
python lora.py \
    --model-path mlx-community/Llama-3.2-11B-Vision-Instruct-4bit \
    --dataset your-dataset-id \
    --image-resize-shape 512 512 \
    --batch-size 2 \
    --epochs 2 \
    --output-path ./mllama-custom-res-adapter.safetensors
```

## Python API Examples

### Basic LoRA Training

```python
import argparse
from mlx_vlm.lora import main

args = argparse.Namespace(
    model_path="mlx-community/Qwen3-VL-2B-Instruct-bf16",
    dataset="your-huggingface-dataset-id",
    split="train",
    dataset_config=None,
    batch_size=2,
    epochs=2,
    learning_rate=2e-5,
    iters=1000,
    steps_per_report=10,
    steps_per_eval=200,
    steps_per_save=100,
    val_batches=25,
    max_seq_length=2048,
    lora_rank=8,
    lora_alpha=16,
    lora_dropout=0.0,
    output_path="./qwen3-lora-adapter.safetensors",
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

### Resume from Checkpoint

```python
import argparse
from mlx_vlm.lora import main

args = argparse.Namespace(
    model_path="mlx-community/Qwen3-VL-2B-Instruct-bf16",
    dataset="your-dataset-id",
    split="train",
    dataset_config=None,
    batch_size=2,
    epochs=2,
    learning_rate=1e-5,
    iters=1000,
    steps_per_report=10,
    steps_per_eval=200,
    steps_per_save=100,
    val_batches=25,
    max_seq_length=2048,
    lora_rank=8,
    lora_alpha=16,
    lora_dropout=0.0,
    output_path="./qwen3-lora-adapter-v2.safetensors",
    adapter_path="./qwen3-lora-adapter.safetensors",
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

### Custom Dataset Transformation

```python
import argparse
import json
from mlx_vlm.lora import main

custom_format = {
    "user": [
        {"type": "image", "image": "{image}"},
        {"type": "text", "text": "{question}"}
    ],
    "assistant": [
        {"type": "text", "text": "{answer}"}
    ]
}

args = argparse.Namespace(
    model_path="mlx-community/Qwen3-VL-2B-Instruct-bf16",
    dataset="your-dataset-id",
    split="train",
    dataset_config=None,
    batch_size=2,
    epochs=2,
    learning_rate=2e-5,
    iters=1000,
    steps_per_report=10,
    steps_per_eval=200,
    steps_per_save=100,
    val_batches=25,
    max_seq_length=2048,
    lora_rank=8,
    lora_alpha=16,
    lora_dropout=0.0,
    output_path="./qwen3-custom-format-adapter.safetensors",
    adapter_path=None,
    full_finetune=False,
    train_vision=False,
    grad_checkpoint=False,
    grad_clip=None,
    train_on_completions=False,
    gradient_accumulation_steps=1,
    assistant_id=77091,
    image_resize_shape=None,
    custom_prompt_format=json.dumps(custom_format)
)

main(args)
```

### Creating a Training Dataset Programmatically

```python
from datasets import Dataset
from PIL import Image

def prepare_qwen3_dataset(num_samples, image_dir):
    dataset_dict = {"images": [], "messages": []}

    for idx in range(num_samples):
        image = Image.open(f"{image_dir}/image_{idx}.jpg")
        messages = [
            {
                "role": "user",
                "content": [
                    {"type": "image", "image": image},
                    {"type": "text", "text": "Describe this image"}
                ]
            },
            {
                "role": "assistant",
                "content": [{"type": "text", "text": "Your annotation here"}]
            }
        ]
        dataset_dict["images"].append(image)
        dataset_dict["messages"].append(messages)

    dataset = Dataset.from_dict(dataset_dict)
    dataset.push_to_hub("your-username/your-dataset-name")
    return dataset
```

## Training Tips

### Memory Optimization
- Use `--grad-checkpoint` to reduce memory usage (slightly slower)
- Reduce `--batch-size` if running out of memory
- Use `--gradient-accumulation-steps` to simulate larger batch sizes

### Convergence & Quality
- Start with lower learning rates (`1e-5` to `2e-5`) for LoRA
- Increase `--lora-rank` (16–32) for more expressive adapters
- Use `--train-vision` only if vision quality matters for your task
- Monitor validation metrics with `--steps-per-eval`

### Hardware-Specific
- On Apple Silicon, MLX automatically optimizes memory and compute
- For larger models (>11B), enable gradient checkpointing
- Ensure `--batch-size` balances speed and memory usage

## Output

Training displays loss, running average, tokens/sec, and estimated time remaining at each `--steps-per-report` interval. The trained adapter is saved to `--output-path` on completion.