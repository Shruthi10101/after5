import json
import os
from contextlib import asynccontextmanager
from datetime import datetime
from typing import Any

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.database import Base, engine, get_database_session
from app.models import Outing, Participant, Preference
from app.schemas import (
    GeneratePlansResponse,
    OutingCreateRequest,
    OutingResponse,
    ParticipantCreateRequest,
    ParticipantResponse,
    PlanOptionResponse,
    PreferenceCreateRequest,
    PreferenceResponse,
)
from app.services.invite_code import generate_invite_code


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="After5 API",
    description="AI-powered solo and group outing planning API",
    version="1.0.0",
    lifespan=lifespan,
)


app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://(localhost|127\.0\.0\.1):\d+",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {
        "name": "After5 API",
        "status": "running",
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.post(
    "/outings",
    response_model=OutingResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_outing(
    outing_data: OutingCreateRequest,
    database: Session = Depends(get_database_session),
):
    normalized_name = outing_data.name.strip()
    normalized_city = outing_data.city.strip()
    normalized_notes = (
        outing_data.notes.strip()
        if outing_data.notes and outing_data.notes.strip()
        else None
    )

    if not normalized_name:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Outing name cannot be empty.",
        )

    if not normalized_city:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="City cannot be empty.",
        )

    invite_code = (
        generate_invite_code(database)
        if outing_data.planning_mode == "group"
        else None
    )

    new_outing = Outing(
        name=normalized_name,
        planning_mode=outing_data.planning_mode,
        outing_date=outing_data.outing_date,
        outing_time=outing_data.outing_time,
        city=normalized_city,
        notes=normalized_notes,
        invite_code=invite_code,
    )

    try:
        database.add(new_outing)
        database.commit()
        database.refresh(new_outing)
    except SQLAlchemyError as error:
        database.rollback()

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="The outing could not be created.",
        ) from error

    return new_outing


@app.get(
    "/outings/code/{invite_code}",
    response_model=OutingResponse,
)
def get_outing_by_invite_code(
    invite_code: str,
    database: Session = Depends(get_database_session),
):
    normalized_code = invite_code.strip().upper()

    outing = (
        database.query(Outing)
        .filter(Outing.invite_code == normalized_code)
        .first()
    )

    if outing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="We could not find an outing with that invite code.",
        )

    if outing.planning_mode != "group":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Solo outings cannot be joined.",
        )

    return outing


@app.get(
    "/outings/{outing_id}",
    response_model=OutingResponse,
)
def get_outing(
    outing_id: int,
    database: Session = Depends(get_database_session),
):
    outing = (
        database.query(Outing)
        .filter(Outing.id == outing_id)
        .first()
    )

    if outing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The outing could not be found.",
        )

    return outing


@app.post(
    "/outings/{outing_id}/participants",
    response_model=ParticipantResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_participant(
    outing_id: int,
    participant_data: ParticipantCreateRequest,
    database: Session = Depends(get_database_session),
):
    outing = (
        database.query(Outing)
        .filter(Outing.id == outing_id)
        .first()
    )

    if outing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The outing could not be found.",
        )

    if outing.planning_mode != "group":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Participants cannot join a solo outing.",
        )

    normalized_display_name = participant_data.display_name.strip()

    if not normalized_display_name:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Display name cannot be empty.",
        )

    new_participant = Participant(
        outing_id=outing.id,
        display_name=normalized_display_name,
        is_organizer=False,
        status="joined",
    )

    try:
        database.add(new_participant)
        database.commit()
        database.refresh(new_participant)
    except SQLAlchemyError as error:
        database.rollback()

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="The participant could not be added.",
        ) from error

    return new_participant


@app.get(
    "/outings/{outing_id}/participants",
    response_model=list[ParticipantResponse],
)
def get_outing_participants(
    outing_id: int,
    database: Session = Depends(get_database_session),
):
    outing = (
        database.query(Outing)
        .filter(Outing.id == outing_id)
        .first()
    )

    if outing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The outing could not be found.",
        )

    return (
        database.query(Participant)
        .filter(Participant.outing_id == outing_id)
        .order_by(Participant.joined_at.asc())
        .all()
    )


@app.post(
    "/outings/{outing_id}/preferences",
    response_model=PreferenceResponse,
    status_code=status.HTTP_201_CREATED,
)
def save_preferences(
    outing_id: int,
    preference_data: PreferenceCreateRequest,
    database: Session = Depends(get_database_session),
):
    outing = (
        database.query(Outing)
        .filter(Outing.id == outing_id)
        .first()
    )

    if outing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The outing could not be found.",
        )

    participant = None

    if preference_data.participant_id is not None:
        participant = (
            database.query(Participant)
            .filter(
                Participant.id == preference_data.participant_id,
                Participant.outing_id == outing_id,
            )
            .first()
        )

        if participant is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="The participant could not be found in this outing.",
            )

    normalized_dietary = (
        preference_data.dietary.strip()
        if preference_data.dietary
        and preference_data.dietary.strip()
        else None
    )

    existing_preference = None

    if preference_data.participant_id is not None:
        existing_preference = (
            database.query(Preference)
            .filter(
                Preference.outing_id == outing_id,
                Preference.participant_id
                == preference_data.participant_id,
            )
            .first()
        )

    if existing_preference is not None:
        existing_preference.budget = preference_data.budget
        existing_preference.transportation = (
            preference_data.transportation
        )
        existing_preference.dietary = normalized_dietary
        existing_preference.environment = preference_data.environment
        existing_preference.energy = preference_data.energy
        preference = existing_preference
    else:
        preference = Preference(
            outing_id=outing_id,
            participant_id=preference_data.participant_id,
            budget=preference_data.budget,
            transportation=preference_data.transportation,
            dietary=normalized_dietary,
            environment=preference_data.environment,
            energy=preference_data.energy,
        )

        database.add(preference)

    if participant is not None:
        participant.status = "preferences_submitted"

    try:
        database.commit()
        database.refresh(preference)
    except SQLAlchemyError as error:
        database.rollback()

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="The preferences could not be saved.",
        ) from error

    return preference


@app.get(
    "/outings/{outing_id}/preferences",
    response_model=list[PreferenceResponse],
)
def get_preferences(
    outing_id: int,
    database: Session = Depends(get_database_session),
):
    outing = (
        database.query(Outing)
        .filter(Outing.id == outing_id)
        .first()
    )

    if outing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The outing could not be found.",
        )

    return (
        database.query(Preference)
        .filter(Preference.outing_id == outing_id)
        .order_by(Preference.created_at.asc())
        .all()
    )


def summarize_preference_values(
    preferences: list[Preference],
    field_name: str,
) -> list[str]:
    values: list[str] = []

    for preference in preferences:
        value = getattr(preference, field_name, None)

        if value and value not in values:
            values.append(value)

    return values


def get_cost_label(budgets: list[str]) -> str:
    if "under20" in budgets:
        return "About $15–20 per person"

    if "20to40" in budgets:
        return "About $25–35 per person"

    return "About $40–55 per person"


def build_fallback_plans(
    outing: Outing,
    preferences: list[Preference],
) -> list[dict[str, str]]:
    budgets = summarize_preference_values(preferences, "budget")
    transportation = summarize_preference_values(
        preferences,
        "transportation",
    )
    environments = summarize_preference_values(
        preferences,
        "environment",
    )
    energy_levels = summarize_preference_values(
        preferences,
        "energy",
    )
    dietary_values = summarize_preference_values(
        preferences,
        "dietary",
    )

    estimated_cost = get_cost_label(budgets)

    transportation_note = (
        "Choose stops within a short walk of each other."
        if "walk" in transportation
        else (
            "Choose places located near public transit."
            if "transit" in transportation
            else "Choose places with convenient parking."
        )
    )

    prefers_outdoors = "outdoor" in environments
    prefers_low_energy = "low" in energy_levels
    prefers_high_energy = "high" in energy_levels

    dietary_note = (
        f"Keep the group's dietary needs in mind: "
        f"{', '.join(dietary_values)}."
        if dietary_values
        else "No major dietary restrictions were submitted."
    )

    first_activity = (
        "A relaxed lakefront or neighborhood walk"
        if prefers_outdoors
        else "A cozy café or bookstore visit"
    )

    second_activity = (
        "Bowling, arcade games, or karaoke"
        if prefers_high_energy
        else "A museum, gallery, or local market"
    )

    third_activity = (
        "Coffee, dessert, and a quiet evening activity"
        if prefers_low_energy
        else "Dinner followed by live music"
    )

    return [
        {
            "id": "plan-1",
            "title": "The Easygoing Evening",
            "activity": first_activity,
            "food": "Casual dinner with flexible menu options",
            "estimated_cost": estimated_cost,
            "transportation_note": transportation_note,
            "environment": (
                "Mostly outdoors"
                if prefers_outdoors
                else "Mostly indoors"
            ),
            "energy_match": "Relaxed and low-pressure",
            "reason": (
                f"This option keeps the evening simple and realistic. "
                f"{dietary_note}"
            ),
        },
        {
            "id": "plan-2",
            "title": "The Something-New Plan",
            "activity": second_activity,
            "food": "A nearby restaurant followed by dessert",
            "estimated_cost": estimated_cost,
            "transportation_note": transportation_note,
            "environment": "Indoor with flexible backup options",
            "energy_match": (
                "High energy"
                if prefers_high_energy
                else "Moderate energy"
            ),
            "reason": (
                "This plan gives the group a memorable activity without "
                "making transportation or cost unnecessarily difficult."
            ),
        },
        {
            "id": "plan-3",
            "title": "Dinner Plus One More Stop",
            "activity": third_activity,
            "food": "Group-friendly dinner and a second casual stop",
            "estimated_cost": estimated_cost,
            "transportation_note": transportation_note,
            "environment": (
                "Indoor and outdoor mix"
                if "either" in environments
                else "Designed around the submitted environment preference"
            ),
            "energy_match": "Balanced",
            "reason": (
                f"This is the most balanced choice for {outing.name}. "
                "It combines food with one additional activity while "
                "remaining easy to adjust."
            ),
        },
    ]


def generate_plans_with_ai(
    outing: Outing,
    preferences: list[Preference],
    fallback_plans: list[dict[str, str]],
) -> list[dict[str, str]] | None:
    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        return None

    try:
        from openai import OpenAI

        client = OpenAI(api_key=api_key)

        preference_summary = [
            {
                "budget": preference.budget,
                "transportation": preference.transportation,
                "dietary": preference.dietary,
                "environment": preference.environment,
                "energy": preference.energy,
            }
            for preference in preferences
        ]

        prompt = f"""
You are the recommendation layer for After5, an outing planning app.

Create exactly three realistic outing plan options.

Outing:
Name: {outing.name}
City: {outing.city}
Date: {outing.outing_date}
Time: {outing.outing_time}
Notes: {outing.notes or "None"}

Submitted preferences:
{json.dumps(preference_summary, indent=2)}

The application has already handled hard constraints.
Improve the fallback candidates below by making their titles,
activities, food suggestions, and explanations more personalized.

Fallback candidates:
{json.dumps(fallback_plans, indent=2)}

Return only valid JSON in this exact structure:

{{
  "plans": [
    {{
      "id": "plan-1",
      "title": "string",
      "activity": "string",
      "food": "string",
      "estimated_cost": "string",
      "transportation_note": "string",
      "environment": "string",
      "energy_match": "string",
      "reason": "string"
    }}
  ]
}}

Return exactly three plans.
Do not include markdown.
Do not claim a specific business is open.
Do not invent exact travel times.
"""

        response = client.responses.create(
            model=os.getenv(
                "OPENAI_MODEL",
                "gpt-4.1-mini",
            ),
            input=prompt,
        )

        parsed_response: dict[str, Any] = json.loads(
            response.output_text,
        )

        plans = parsed_response.get("plans")

        if not isinstance(plans, list) or len(plans) != 3:
            return None

        validated_plans = [
            PlanOptionResponse.model_validate(plan).model_dump()
            for plan in plans
        ]

        return validated_plans
    except Exception:
        return None


@app.post(
    "/outings/{outing_id}/generate",
    response_model=GeneratePlansResponse,
)
def generate_plans(
    outing_id: int,
    database: Session = Depends(get_database_session),
):
    outing = (
        database.query(Outing)
        .filter(Outing.id == outing_id)
        .first()
    )

    if outing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="The outing could not be found.",
        )

    preferences = (
        database.query(Preference)
        .filter(Preference.outing_id == outing_id)
        .order_by(Preference.created_at.asc())
        .all()
    )

    if not preferences:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Add preferences before generating plans.",
        )

    fallback_plans = build_fallback_plans(
        outing,
        preferences,
    )

    ai_plans = generate_plans_with_ai(
        outing,
        preferences,
        fallback_plans,
    )

    used_ai = ai_plans is not None
    final_plans = ai_plans or fallback_plans

    return GeneratePlansResponse(
        outing_id=outing.id,
        outing_name=outing.name,
        generated_at=datetime.utcnow(),
        used_ai=used_ai,
        plans=[
            PlanOptionResponse.model_validate(plan)
            for plan in final_plans
        ],
    )