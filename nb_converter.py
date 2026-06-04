"""
This scripts converts Jupyter notebooks to MDX files for Docusaurus.
Usage: python nb_converter.py <notebook_path> <output_path>
"""

import os
import re
import sys
import argparse
import subprocess

FRONTMATTER = "---\nid: {id}\ntitle: {title}\n---\n\n"

OUTPUT_DIR = "my-docs/docs/tutorial-basics"

VENV_JUPYTER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "venv", "bin", "jupyter")


def fix_mdx(content: str) -> str:
    """Post-process nbconvert markdown output to be MDX-safe.

    MDX v2 (Docusaurus v3+) differences from CommonMark:
    - Indented code blocks (4-space) are disabled → wrap them in fenced blocks.
    - Bare { } outside code are parsed as JSX expressions → escape them.
    - <| (LLM special tokens) are parsed as JSX → escape with HTML entity.
    - Code blocks whose content contains ``` must use 4-backtick outer fences.
    """
    lines = content.split("\n")
    result = []
    i = 0

    while i < len(lines):
        line = lines[i]

        # Detect opening fence: ``` or ~~~, optionally followed by a language tag
        open_match = re.match(r"^(`{3,}|~{3,})(\S*)", line)
        if open_match:
            fence_char = open_match.group(1)[0]
            fence_len = len(open_match.group(1))
            lang = open_match.group(2)
            # Collect all lines until the matching closing fence
            body = []
            i += 1
            while i < len(lines):
                close_match = re.match(rf"^{re.escape(fence_char)}{{{fence_len},}}\s*$", lines[i])
                if close_match:
                    i += 1
                    break
                body.append(lines[i])
                i += 1
            # If body itself contains ``` use 4-backtick outer fence to avoid nesting issues
            inner_ticks = max((len(m.group()) for m in re.finditer(r"`+", "\n".join(body))), default=0)
            outer_len = max(fence_len, inner_ticks + 1)
            outer = fence_char * outer_len
            result.append(f"{outer}{lang}")
            result.extend(body)
            result.append(outer)
            continue

        # Convert indented output blocks (4-space, produced by nbconvert for
        # cell outputs) into fenced code blocks, since MDX v2 disables them.
        if line.startswith("    "):
            block = []
            while i < len(lines) and (lines[i].startswith("    ") or lines[i] == ""):
                block.append(lines[i])
                i += 1
            # Strip trailing blank lines
            while block and block[-1] == "":
                block.pop()
            dedented = [l[4:] if l.startswith("    ") else l for l in block]
            result.append("```")
            result.extend(dedented)
            result.append("```")
            continue

        # Outside code: escape { and } so MDX doesn't treat them as expressions
        line = re.sub(r"\{", r"&#123;", line)
        line = re.sub(r"\}", r"&#125;", line)

        # Escape bare <| (LLM special tokens like <|im_start|>) as HTML entity
        line = re.sub(r"<\|", r"&lt;|", line)

        result.append(line)
        i += 1

    return "\n".join(result)


def convert_notebook(nb_path, output_dir):
    jupyter_cmd = VENV_JUPYTER if os.path.exists(VENV_JUPYTER) else "jupyter"
    subprocess.run([jupyter_cmd, "nbconvert", "--to", "markdown", nb_path, "--output-dir", output_dir])

    base = os.path.splitext(os.path.basename(nb_path))[0]
    md_path = os.path.join(output_dir, base + ".md")
    mdx_path = os.path.join(output_dir, base + ".mdx")

    title = base.replace("_", " ").replace("-", " ").title()

    with open(md_path) as f:
        content = f.read()

    with open(mdx_path, "w") as f:
        f.write(FRONTMATTER.format(id=base, title=title) + fix_mdx(content))

    os.remove(md_path)
    print(f"Converted {nb_path} to {mdx_path}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('input', help='Path to .ipynb file or folder')
    parser.add_argument('--output', default=OUTPUT_DIR)
    args = parser.parse_args()

    os.makedirs(args.output, exist_ok=True)

    if args.input.endswith('.ipynb'):
        print(f"Converting {args.input} to {args.output}")
        convert_notebook(args.input, args.output)
    elif os.path.isdir(args.input):
        print(f"Converting {args.input} to {args.output}")
        for f in os.listdir(args.input):
            if f.endswith('.ipynb'):
                print(f"Converting {f} to {args.output}")
                convert_notebook(os.path.join(args.input, f), args.output)
    else:
        print(f"Error: {args.input} is not a valid file or directory")
        sys.exit(1)

if __name__ == "__main__":
    main()
