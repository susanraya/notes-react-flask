"""Views for API.

Endpoints the approved API spec declares without naming a component that owns them.

Every view is a stub returning a placeholder. The shape comes from the approved
API spec; the behaviour does not exist yet.
"""

from flask_openapi3 import APIBlueprint

from app.schemas import HealthOut
from app.stubs import not_implemented

bp = APIBlueprint("api", __name__)


@bp.get("/api/health", responses={200: HealthOut})
def get_api_health() -> dict[str, str]:
    """Liveness/readiness check for the thin app server used by the deployment; returns a simple
    status."""
    return not_implemented("GET /api/health")


@bp.get("/")
def get_root() -> dict[str, str]:
    """Serves the built React SPA entry point and static assets."""
    return not_implemented("GET /")
