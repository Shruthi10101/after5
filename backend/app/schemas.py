from datetime import date, datetime, time
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


PlanningMode = Literal["solo", "group"]
ParticipantStatus = Literal[
    "joined",
    "preferences_submitted",
    "ready",
]


class OutingCreateRequest(BaseModel):
    name: str = Field(
        min_length=1,
        max_length=120,
    )
    planning_mode: PlanningMode
    outing_date: date
    outing_time: time
    city: str = Field(
        min_length=1,
        max_length=120,
    )
    notes: str | None = Field(
        default=None,
        max_length=1000,
    )


class OutingResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    planning_mode: PlanningMode
    outing_date: date
    outing_time: time
    city: str
    notes: str | None
    invite_code: str | None
    created_at: datetime


class ParticipantCreateRequest(BaseModel):
    display_name: str = Field(
        min_length=1,
        max_length=80,
    )


class ParticipantResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    outing_id: int
    display_name: str
    is_organizer: bool
    status: ParticipantStatus
    joined_at: datetime


class PreferenceCreateRequest(BaseModel):
    participant_id: int | None = None
    budget: str = Field(
        min_length=1,
        max_length=30,
    )
    transportation: str = Field(
        min_length=1,
        max_length=40,
    )
    dietary: str | None = Field(
        default=None,
        max_length=500,
    )
    environment: str = Field(
        min_length=1,
        max_length=20,
    )
    energy: str = Field(
        min_length=1,
        max_length=20,
    )


class PreferenceResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    outing_id: int
    participant_id: int | None
    budget: str
    transportation: str
    dietary: str | None
    environment: str
    energy: str
    created_at: datetime


class PlanOptionResponse(BaseModel):
    id: str
    title: str
    activity: str
    food: str
    estimated_cost: str
    transportation_note: str
    environment: str
    energy_match: str
    reason: str


class GeneratePlansResponse(BaseModel):
    outing_id: int
    outing_name: str
    generated_at: datetime
    used_ai: bool
    plans: list[PlanOptionResponse]