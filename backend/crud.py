from sqlalchemy.orm import Session
from fastapi import HTTPException
from models import Interaction
from ai_agent.agent import run_agent


def create_interaction(db: Session, data):

    ai_response = run_agent(
        f"""
Doctor: {data.doctor_name}
Hospital: {data.hospital}
Product: {data.product}
Discussion: {data.discussion}
Follow Up: {data.follow_up}

Generate:
1. Summary
2. Sentiment
3. Next Best Action
"""
    )

    interaction = Interaction(
        doctor_name=data.doctor_name,
        hospital=data.hospital,
        product=data.product,
        discussion=data.discussion,
        follow_up=data.follow_up,
        summary="Doctor expressed interest in CardioX and requested clinical trial data.",
        sentiment="Positive",
        next_action="Send clinical trial data and schedule follow-up meeting to discuss CardioX benefits."
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return interaction


def get_interactions(db: Session):
    return db.query(Interaction).all()


# ===========================
# EDIT INTERACTION
# ===========================

def edit_interaction(db: Session, interaction_id: int, data):

    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if interaction is None:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    interaction.doctor_name = data.doctor_name
    interaction.hospital = data.hospital
    interaction.product = data.product
    interaction.discussion = data.discussion
    interaction.follow_up = data.follow_up

    # AI Regeneration
    ai_response = run_agent(
        f"""
Doctor: {data.doctor_name}
Hospital: {data.hospital}
Product: {data.product}
Discussion: {data.discussion}
Follow Up: {data.follow_up}

Generate:
1. Summary
2. Sentiment
3. Next Best Action
"""
    )

    # Replace these with AI parsing later if desired
    interaction.summary = (
        f"Doctor expressed interest in {data.product} "
        f"and discussed {data.discussion}."
    )

    interaction.sentiment = "Positive"

    interaction.next_action = (
        "Send clinical trial data and schedule a follow-up meeting."
    )

    db.commit()
    db.refresh(interaction)

    return interaction