from fastapi import APIRouter, Response, Request, status, HTTPException
from ...schemas.quote import QuoteDto
from ...services import pricing as PricingService
from ...dto import api_response

quotes_router = APIRouter(prefix="/quotes")

@quotes_router.post("/")
def create_quotes(request: Request, response: Response, payload: QuoteDto):
    quotes = PricingService.calculate_all_quotes(payload=payload)
    return api_response(status.HTTP_200_OK, "Quote generated successfully!!", data=quotes)