from sqlalchemy import create_engine, Column, Integer, Float, String, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime

Base = declarative_base()
engine = create_engine("sqlite:///database.db")
SessionLocal = sessionmaker(bind=engine)

class Purchase(Base):
    __tablename__ = "purchases"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    amount = Column(Float, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)

def init_db():
    Base.metadata.create_all(bind=engine)

def record_purchase(user_id: int, amount: float):
    session = SessionLocal()
    purchase = Purchase(user_id=user_id, amount=amount)
    session.add(purchase)
    session.commit()
    session.close()

def get_all_purchases():
    session = SessionLocal()
    purchases = session.query(Purchase).all()
    session.close()
    return [{"id": p.id, "user_id": p.user_id, "amount": p.amount, "timestamp": p.timestamp} for p in purchases]
