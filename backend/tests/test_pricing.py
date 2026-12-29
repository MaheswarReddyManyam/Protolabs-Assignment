from decimal import Decimal
import pytest

from src.schemas.quote import QuoteDto
from src.services.pricing import calculate_all_quotes, get_quantity_discount


def test_standard_quote_matches_assignment_example():
    payload = QuoteDto(
        material="aluminium-6061",
        quantity=25,
        dimensions={
            "length": 50,
            "width": 40,
            "height": 20,
        },
    )

    quotes = calculate_all_quotes(payload)
    # print(quotes)
    standard = next(
        quote for quote in quotes
        if quote["lead_time"] == "standard"
    )
    # print(stant)
    assert standard["total"] == Decimal("338.00")
    assert standard["unit_price"] == Decimal("13.52")


def test_quantity_discount_boundaries():
    assert get_quantity_discount(1) == Decimal("0")
    assert get_quantity_discount(9) == Decimal("0")
    assert get_quantity_discount(10) == Decimal("0.10")
    assert get_quantity_discount(99) == Decimal("0.10")
    assert get_quantity_discount(100) == Decimal("0.20")

def test_unsupported_materials():
    payload = QuoteDto(
        material="gold",
        quantity=25,
        dimensions={
            "length": 50,
            "width": 40,
            "height": 20,
        }
    )

    with pytest.raises(ValueError, match="Unsupported material"):
        calculate_all_quotes(payload)

def test_lead_time_multipliers():
    payload = QuoteDto(
        material="aluminium-6061",
        quantity=25,
        dimensions={
            "length": 50,
            "width": 40,
            "height": 20,
        },
    )

    quotes = calculate_all_quotes(payload)

    totals = {
        quote["lead_time"]: quote["total"]
        for quote in quotes
    }

    assert totals["economy"] == Decimal("304.20")
    assert totals["standard"] == Decimal("338.00")
    assert totals["expedited"] == Decimal("507.00")