import subprocess

def ask_llm(prompt: str) -> str:
    result = subprocess.run(
        ["ollama", "run", "phi3"],
        input=prompt,
        text=True,
        capture_output=True
    )
    return result.stdout.strip()