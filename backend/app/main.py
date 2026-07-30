from datetime import datetime, timezone
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(
    title="Financial Compass API",
    description="Backend skeleton for the future cloud-synchronized version.",
    version="0.1.0",
)

class HealthResponse(BaseModel):
    status: str
    timestamp: datetime

class AllocationRequest(BaseModel):
    monthly_income: float = Field(gt=0)
    personal_spending_limit: float = Field(ge=0)
    household_contribution: float = Field(ge=0)
    emergency_current: float = Field(ge=0)
    emergency_target: float = Field(gt=0)

class AllocationResponse(BaseModel):
    planned_outflow: float
    available_surplus: float
    emergency_gap: float
    recommendation: str

@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok", timestamp=datetime.now(timezone.utc))

@app.post("/allocations/preview", response_model=AllocationResponse)
def preview_allocation(payload: AllocationRequest) -> AllocationResponse:
    planned_outflow = payload.personal_spending_limit + payload.household_contribution
    available_surplus = max(0, payload.monthly_income - planned_outflow)
    emergency_gap = max(0, payload.emergency_target - payload.emergency_current)

    if emergency_gap > 0:
        recommendation = (
            "Prioritize the emergency fund. Keep a small learning investment optional "
            "until the target is complete."
        )
    else:
        recommendation = (
            "The emergency fund is complete. Split the surplus between long-term investing "
            "and the house fund according to the user's timeline."
        )

    return AllocationResponse(
        planned_outflow=planned_outflow,
        available_surplus=available_surplus,
        emergency_gap=emergency_gap,
        recommendation=recommendation,
    )
