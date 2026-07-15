from pydantic import BaseModel


class InteractionCreate(BaseModel):
    doctor_name: str
    hospital: str
    product: str
    discussion: str
    follow_up: str


class InteractionResponse(BaseModel):
    id: int
    doctor_name: str
    hospital: str
    product: str
    discussion: str
    follow_up: str
    summary: str | None = None
    sentiment: str | None = None
    next_action: str | None = None
    class Config:
        from_attributes = True