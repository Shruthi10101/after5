import secrets
import string

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Outing


INVITE_CODE_LENGTH = 6

INVITE_CODE_CHARACTERS = (
    string.ascii_uppercase.replace("I", "").replace("O", "")
    + string.digits.replace("0", "").replace("1", "")
)


def generate_invite_code(database: Session) -> str:
    maximum_attempts = 20

    for _ in range(maximum_attempts):
        invite_code = "".join(
            secrets.choice(INVITE_CODE_CHARACTERS)
            for _ in range(INVITE_CODE_LENGTH)
        )

        existing_outing = database.scalar(
            select(Outing).where(Outing.invite_code == invite_code)
        )

        if existing_outing is None:
            return invite_code

    raise RuntimeError("Unable to generate a unique invite code.")