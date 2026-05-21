from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import json
import math
import requests
from dotenv import load_dotenv
from pathlib import Path

import logging

# ----------------------------
# Setup & Config
# ----------------------------
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("backend.main")

VECTOR_STORE_PATH = BASE_DIR / "data" / "vector_store.json"

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    logger.warning("GROQ_API_KEY not found in .env!")

GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_HEADERS = {
    "Authorization": f"Bearer {GROQ_API_KEY}",
    "Content-Type": "application/json"
}

app = FastAPI(title="Priya Portfolio RAG API")

ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------
# Load Sentence Transformer (once at startup)
# ----------------------------
EMBEDDING_MODEL_NAME = os.getenv("EMBEDDING_MODEL", "all-MiniLM-L6-v2")

logger.info("Loading sentence-transformers model...")
try:
    from sentence_transformers import SentenceTransformer
    _embed_model = SentenceTransformer(EMBEDDING_MODEL_NAME)
    logger.info("Semantic embedding model loaded.")
except Exception as e:
    _embed_model = None
    logger.error(f"Could not load sentence-transformers: {e}")


def get_query_embedding(text: str):
    """Encode a query string using the same model used for indexing."""
    if _embed_model is None:
        return []
    try:
        vec = _embed_model.encode(text, normalize_embeddings=True)
        return vec.tolist()
    except Exception as e:
        logger.error(f"Embedding error: {e}")
        return []


# ----------------------------
# Vector Store
# ----------------------------
def load_vectors():
    if not VECTOR_STORE_PATH.exists():
        logger.warning("vector_store.json not found. Run prepare_embeddings.py first.")
        return []
    with open(VECTOR_STORE_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)
    logger.info(f"Loaded {len(data)} semantic vectors from store.")
    return data

VECTOR_DB: list[dict] = load_vectors()


def cosine_similarity(vec1, vec2):
    dot = sum(a * b for a, b in zip(vec1, vec2))
    na = math.sqrt(sum(a * a for a in vec1))
    nb = math.sqrt(sum(b * b for b in vec2))
    if na == 0 or nb == 0:
        return 0.0
    return dot / (na * nb)


def find_relevant_context(query: str, top_k: int = 4) -> str:
    """Retrieve the most semantically relevant resume chunks for this query."""
    global VECTOR_DB
    if not VECTOR_DB:
        VECTOR_DB = load_vectors()
    if not VECTOR_DB:
        return "No portfolio data available. Please run prepare_embeddings.py first."

    query_embedding = get_query_embedding(query)
    if not query_embedding:
        # Fallback: return all chunks joined
        return "\n\n".join(e["text"] for e in VECTOR_DB[:top_k])

    scored = [
        (cosine_similarity(query_embedding, e["embedding"]), e["text"])
        for e in VECTOR_DB
    ]
    scored.sort(key=lambda x: x[0], reverse=True)

    # Log top scores for debugging
    logger.debug(f"Top scores for '{query[:40]}': {[round(s,3) for s,_ in scored[:top_k]]}")

    return "\n\n---\n\n".join(text for _, text in scored[:top_k])


# ----------------------------
# Groq Chat
# ----------------------------
def chat_with_groq(user_message: str, context: str) -> str:
    try:
        payload = {
            "model": "llama-3.3-70b-versatile",
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "You are an AI assistant embedded in Priya S's personal portfolio website. "
                        "Your ONLY job is to answer questions about Priya using the resume context below. "
                        "Be concise (2-4 sentences max), professional, and speak in third person about Priya. "
                        "If an answer is clearly not in the context, say 'I don't have that information about Priya.' "
                        "Never make up facts."
                    )
                },
                {
                    "role": "user",
                    "content": f"Resume context:\n{context}\n\nQuestion: {user_message}"
                }
            ],
            "max_tokens": 400,
            "temperature": 0.5
        }
        response = requests.post(GROQ_API_URL, headers=GROQ_HEADERS, json=payload, timeout=30)
        if response.status_code == 200:
            return response.json()["choices"][0]["message"]["content"].strip()
        logger.error(f"Groq error {response.status_code}: {response.text[:200]}")
        return None
    except Exception as e:
        logger.error(f"Groq exception: {e}")
        return None


# ----------------------------
# Request Model
# ----------------------------
class ChatRequest(BaseModel):
    message: str


# ----------------------------
# Endpoints
# ----------------------------
@app.get("/")
def root():
    return {
        "status": "running",
        "vectors_loaded": len(VECTOR_DB),
        "embedding_model": EMBEDDING_MODEL_NAME,
        "chat_model": "groq/llama-3.3-70b-versatile"
    }

@app.get("/health")
def health():
    return {"status": "ok", "vectors": len(VECTOR_DB)}


@app.post("/chat")
def chat_endpoint(request: ChatRequest):
    try:
        user_message = request.message.strip()
        if not user_message:
            raise HTTPException(status_code=400, detail="Message cannot be empty")

        # 1. Semantic retrieval
        context = find_relevant_context(user_message, top_k=4)

        # 2. Groq LLM generation
        answer = chat_with_groq(user_message, context)

        if answer:
            return {"response": answer}

        # Fallback
        return {"response": f"Here's what I found about Priya:\n\n{context[:600]}"}

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in /chat: {e}", exc_info=True)
        return {"response": "Sorry, an error occurred. Please try again."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8080)