from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from ai_agent.agent import run_agent
from database import engine, Base, get_db

import models

from schemas import InteractionCreate
from crud import (
    create_interaction,
    get_interactions,
    edit_interaction
)

app = FastAPI(title="AI First CRM HCP Module")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {
        "message": "AI First CRM Backend Running Successfully"
    }


@app.post("/interactions")
def add_interaction(
    interaction: InteractionCreate,
    db: Session = Depends(get_db)
):
    return create_interaction(db, interaction)


@app.get("/interactions")
def all_interactions(
    db: Session = Depends(get_db)
):
    return get_interactions(db)


@app.post("/ai-chat")
def ai_chat(data: dict):

    message = data["message"]

    response = run_agent(message)

    return {
        "response": response
    }


@app.put("/interactions/{interaction_id}")
def update_interaction(
    interaction_id: int,
    interaction: InteractionCreate,
    db: Session = Depends(get_db)
):
    return edit_interaction(db, interaction_id, interaction)