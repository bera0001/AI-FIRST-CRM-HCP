from sqlalchemy import Column, Integer, String, Text, DateTime
from database import Base
from datetime import datetime


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    doctor_name = Column(String(100))
    hospital = Column(String(150))
    product = Column(String(150))
    discussion = Column(Text)
    follow_up = Column(String(100))
    summary = Column(Text)
    sentiment = Column(String(50))
    next_action = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)