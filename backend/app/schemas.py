"""Request and response models for the API.

Pydantic models used as the `body`/`path` arguments and `responses` entries of the
views in `app/routes/`. The frontend's typed client, and the Test Writer's tests, are
generated from these shapes.
"""

from pydantic import BaseModel, Field


class HealthOut(BaseModel):
    """Body of a successful `GET /api/health` liveness/readiness check."""

    status: str = Field(..., description="Simple liveness indicator, e.g. 'ok'.")
