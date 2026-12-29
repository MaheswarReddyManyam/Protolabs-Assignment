from fastapi import status
from ..schemas.quote import QuoteDto
from ..dto import ApiException

from decimal import Decimal, ROUND_HALF_UP
from ..data.catalogue import MATERIALS, MACHINING, QUANTITY_DISCOUNTS, LEAD_TIMES

CENT = Decimal("0.01")

def money(value: Decimal):
    return value.quantize(CENT, rounding=ROUND_HALF_UP)


def get_quantity_discount(quantity: int):
    for tier in QUANTITY_DISCOUNTS:
        min = tier["min_quantity"]
        max = tier["max_quantity"]

        if quantity >= min and (max is None or quantity <= max):
            return Decimal(str(tier["discount"]))

    return Decimal("0")


def calculate_price(payload, lead_time: str):
    """Calculate the detailed price for one lead-time option."""

    # Validate material
    material = MATERIALS.get(payload.material)

    if material is None:
        raise ApiException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Unsupported material", "invalid_material")

    # Read and convert dimensions to Decimal
    length = Decimal(str(payload.dimensions.length))
    width = Decimal(str(payload.dimensions.width))
    height = Decimal(str(payload.dimensions.height))

    # Validate maximum dimensions
    limits = MACHINING["max_dimensions_mm"]

    if (
        length > Decimal(str(limits["length"]))
        or width > Decimal(str(limits["width"]))
        or height > Decimal(str(limits["height"]))
    ):
        raise ApiException(status.HTTP_422_UNPROCESSABLE_CONTENT, "Part dimensions exceed the maximum allowed size", "dimensions_exceeded")

    quantity = payload.quantity

    # Calculate volume in cubic centimetres
    volume_cm3 = (length * width * height) / Decimal("1000")

    # Calculate per-part costs
    material_rate = Decimal(str(material["cost_per_cm3"]))
    machining_cost = Decimal(
        str(MACHINING["machining_cost_per_part"])
    )

    material_cost_per_part = volume_cm3 * material_rate
    raw_per_part_cost = material_cost_per_part + machining_cost

    # Calculate parts subtotal and quantity discount
    parts_subtotal = raw_per_part_cost * quantity

    discount_rate = get_quantity_discount(quantity)
    discount_amount = parts_subtotal * discount_rate

    # Add setup fee
    setup_fee = Decimal(str(MACHINING["setup_fee"]))

    subtotal_after_discount = parts_subtotal - discount_amount + setup_fee

    # Applying lead-time multiplier
    lead_config = LEAD_TIMES[lead_time]
    multiplier = Decimal(str(lead_config["multiplier"]))

    total = subtotal_after_discount * multiplier
    unit_price = total / quantity

    # Return a detailed breakdown
    return {
        "lead_time": lead_time,
        "delivery_days": lead_config["delivery_days"],
        "volume_cm3": float(volume_cm3),

        "material_cost_per_part": money(material_cost_per_part),
        "machining_cost_per_part": money(machining_cost),
        "raw_per_part_cost": money(raw_per_part_cost),

        "quantity": quantity,
        "parts_subtotal": money(parts_subtotal),

        "discount_rate": float(discount_rate),
        "discount_amount": money(discount_amount),

        "setup_fee": money(setup_fee),
        "subtotal_after_discount": money(subtotal_after_discount),

        "lead_time_multiplier": float(multiplier),
        "total": money(total),
        "unit_price": money(unit_price),
    }


def calculate_all_quotes(payload: QuoteDto) -> list[dict]:
    """Calculate Economy, Standard, and Expedited quotes."""

    return [
        calculate_price(payload, lead_time)
        for lead_time in LEAD_TIMES
    ]