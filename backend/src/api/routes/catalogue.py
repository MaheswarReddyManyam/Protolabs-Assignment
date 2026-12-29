from fastapi import APIRouter, Request, Response

from src.data.catalogue import MACHINING, MATERIALS, QUANTITY_DISCOUNTS, LEAD_TIMES
from ...dto import api_response

catalogue_router =APIRouter(prefix="/catalogue")

@catalogue_router.get("/get")
def get_catalogue():
    data = {
        "materials": [
            {
                "code": code,
                "name": details["name"],
                "costPerCm3": details["cost_per_cm3"],
            }
            for code, details in MATERIALS.items()
        ],
        "pricing": {
            "setupFee": MACHINING["setup_fee"],
            "machiningCostPerPart": MACHINING["machining_cost_per_part"],
            "maxDimensionsMm": MACHINING["max_dimensions_mm"],
        },
        "quantityDiscounts": [
            {
                "minQuantity": tier["min_quantity"],
                "maxQuantity": tier["max_quantity"],
                "discount": tier["discount"],
            }
            for tier in QUANTITY_DISCOUNTS
        ],
        "leadTimes": [
            {
                "code": code,
                "multiplier": details["multiplier"],
                "deliveryDays": details["delivery_days"],
            }
            for code, details in LEAD_TIMES.items()
        ],
    }

    return api_response(200, "success", data=data)    