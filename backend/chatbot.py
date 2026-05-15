import os
import requests
from dotenv import load_dotenv

load_dotenv()

HF_API_KEY = os.getenv("HF_API_KEY")
API_URL = "https://api-inference.huggingface.co/models/EleutherAI/gpt-neo-125M"

HEADERS = {
    "Authorization": f"Bearer {HF_API_KEY}",
    "Content-Type": "application/json"
}

def chat_with_ai(message: str) -> str:
    """
    Sends a message to GPT-Neo and returns AI response about Priya.
    """
    payload = {
        "inputs": f"""
You are an AI assistant for Priya's portfolio.
Answer questions ONLY about Priya.

User: {message}
AI:
""",
        "options": {"wait_for_model": True}  # waits if model is loading
    }

    try:
        response = requests.post(API_URL, headers=HEADERS, json=payload, timeout=30)
        response.raise_for_status()
        data = response.json()

        # Extract generated text
        if isinstance(data, list) and "generated_text" in data[0]:
            answer = data[0]["generated_text"]
            # Optional: remove the prompt text before AI answer
            answer = answer.split("AI:")[-1].strip()
            return answer
        return str(data)

    except Exception as e:
        print("Exception:", e)
        return "AI service failed. Please try again."


# Test
if __name__ == "__main__":
    user_input = "Tell me about Priya's portfolio projects."
    response = chat_with_ai(user_input)
    print("AI Response:", response)
