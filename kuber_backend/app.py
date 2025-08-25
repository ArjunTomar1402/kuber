from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer
from sqlalchemy import create_engine, Column, Integer, Float, DateTime, func
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import re
from threading import Thread

# --- Database setup ---
DATABASE_URL = "sqlite:///./gold_purchases.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class Purchase(Base):
    __tablename__ = "purchases"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    amount = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)

Base.metadata.create_all(bind=engine)

# --- FastAPI setup ---
app = FastAPI(title="Simplify Gold AI")

# --- CORS setup for frontend integration ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Hugging Face model ---
model = None
tokenizer = None
model_loaded = False  # Track if model is ready

def load_model():
    global model, tokenizer, model_loaded
    model_name = "google/flan-t5-xl"
    tokenizer = AutoTokenizer.from_pretrained(model_name)
    model = AutoModelForSeq2SeqLM.from_pretrained(model_name)
    model_loaded = True

@app.on_event("startup")
def startup_event():
    Thread(target=load_model, daemon=True).start()

# --- Request schemas ---
class QuestionRequest(BaseModel):
    user_id: int
    question: str

class PurchaseRequest(BaseModel):
    user_id: int
    amount: float

# --- Keyword validation ---
VALID_KEYWORDS = [
    "gold", "digital gold", "investment", "buy gold",
    "simplify money", "simplify app", "kuber ai",
    "financial investment", "gold purchase",
    "how to invest gold", "investment app"
]

def is_gold_question(text: str) -> bool:
    text = text.lower()
    return any(re.search(rf"\b{k}\b", text) for k in VALID_KEYWORDS)

# --- API endpoints ---
@app.post("/ask_gold")
def ask_gold(request: QuestionRequest):
    if not is_gold_question(request.question):
        return {"answer": "Sorry, I can only answer questions related to gold investment or Simplify Money app."}

    if not model_loaded:
        return {"answer": "Model is still loading. Please wait a few seconds and try again."}

    # Dynamic prompt with sampling
    input_text = (
        f"You are an expert in gold investment. Answer the question:\n"
        f"Question: {request.question}\n"
        f"Include a friendly nudge about Simplify Money app if appropriate."
    )
    inputs = tokenizer(input_text, return_tensors="pt")
    outputs = model.generate(
        **inputs, max_new_tokens=100, do_sample=True, temperature=0.7
    )
    answer = tokenizer.decode(outputs[0], skip_special_tokens=True)

    nudge = " You can invest in gold using Simplify Money app via digital gold purchase."
    if nudge not in answer:
        answer += nudge

    return {"answer": answer}

@app.post("/purchase_gold")
def purchase_gold(request: PurchaseRequest):
    db = SessionLocal()
    record = Purchase(user_id=request.user_id, amount=request.amount)
    db.add(record)
    db.commit()
    db.refresh(record)
    db.close()
    return {"message": f"Successfully purchased {request.amount} units of digital gold!"}

@app.get("/all_purchases")
def all_purchases():
    db = SessionLocal()
    records = db.query(Purchase).all()
    db.close()
    return [
        {"id": p.id, "user_id": p.user_id, "amount": p.amount, "timestamp": p.timestamp.isoformat()}
        for p in records
    ]

@app.get("/user_total/{user_id}")
def user_total(user_id: int):
    db = SessionLocal()
    total = db.query(func.sum(Purchase.amount)).filter(Purchase.user_id == user_id).scalar() or 0
    db.close()
    return {"user_id": user_id, "total_gold": total}
