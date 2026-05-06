import subprocess

def handle_command(message: str):
    msg = message.lower()

    if "cpu" in msg:
        return subprocess.getoutput("top -bn1 | grep 'Cpu'")

    elif "disk" in msg:
        return subprocess.getoutput("df -h")

    elif "pods" in msg:
        return subprocess.getoutput("kubectl get pods")

    return None