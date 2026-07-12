from datetime import date, datetime, time

from sqlalchemy import Boolean, Date, DateTime, ForeignKey, String, Text, Time
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Outing(Base):
    __tablename__ = "outings"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    name: Mapped[str] = mapped_column(
        String(120),
        nullable=False,
    )

    planning_mode: Mapped[str] = mapped_column(
        String(10),
        nullable=False,
    )

    outing_date: Mapped[date] = mapped_column(
        Date,
        nullable=False,
    )

    outing_time: Mapped[time] = mapped_column(
        Time,
        nullable=False,
    )

    city: Mapped[str] = mapped_column(
        String(120),
        nullable=False,
    )

    notes: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    invite_code: Mapped[str | None] = mapped_column(
        String(6),
        unique=True,
        nullable=True,
        index=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )


class Participant(Base):
    __tablename__ = "participants"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    outing_id: Mapped[int] = mapped_column(
        ForeignKey("outings.id"),
        nullable=False,
        index=True,
    )

    display_name: Mapped[str] = mapped_column(
        String(80),
        nullable=False,
    )

    is_organizer: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False,
    )

    status: Mapped[str] = mapped_column(
        String(30),
        default="joined",
        nullable=False,
    )

    joined_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )


class Preference(Base):
    __tablename__ = "preferences"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    outing_id: Mapped[int] = mapped_column(
        ForeignKey("outings.id"),
        nullable=False,
        index=True,
    )

    participant_id: Mapped[int | None] = mapped_column(
        ForeignKey("participants.id"),
        nullable=True,
        index=True,
    )

    budget: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
    )

    transportation: Mapped[str] = mapped_column(
        String(40),
        nullable=False,
    )

    dietary: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    environment: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
    )

    energy: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )