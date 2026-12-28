MATERIALS = {
    "aluminium-6061": {
        "name": "Aluminium 6061",
        "cost_per_cm3": 0.12
    },
    "stainless-304": {
        "name": "Stainless Steel 304",
        "cost_per_cm3": 0.30
    },
    "brass-c360": {
        "name": "Brass C360",
        "cost_per_cm3": 0.25
    },
    "pom": {
        "name": "POM (Delrin)",
        "cost_per_cm3": 0.06
    }
}

MACHINING = {
    "setup_fee": 50.00,
    "machining_cost_per_part": 8.00,
    "max_dimensions_mm": {
        "length": 400,
        "width": 400,
        "height": 150
    }
}

QUANTITY_DISCOUNTS = [
    {"min_quantity": 1, "max_quantity": 9, "discount": 0.0},
    {"min_quantity": 10, "max_quantity": 99, "discount": 0.10},
    {"min_quantity": 100, "max_quantity": None, "discount": 0.20}
]

LEAD_TIMES = {
    "economy": {
        "multiplier": 0.9,
        "delivery_days": 10
    },
    "standard": {
        "multiplier": 1.0,
        "delivery_days": 5
    },
    "expedited": {
        "multiplier": 1.5,
        "delivery_days": 2
    }
}