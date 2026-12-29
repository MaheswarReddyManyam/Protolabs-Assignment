# Instant Quote – CNC Machining

A full-stack instant quotation application for CNC-machined parts. Customers can select a material, enter part dimensions and quantity, and compare Economy, Standard, and Expedited pricing options.

## Technology stack

- **Backend:** Python, FastAPI, Pydantic
- **Frontend:** Next.js, React, JavaScript
- **Testing:** pytest, HTTPX
- **Pricing:** Decimal-based monetary calculations

> **Frontend implementation note:** The assignment specified Angular. This implementation uses Next.js/React with JavaScript instead. The backend is implemented with FastAPI. This is an intentional technology choice and is disclosed here rather than presented as Angular.

## Features

The application is designed to provide:

- A material catalogue loaded from the backend.
- Part inputs for material, length, width, height, and quantity.
- Validation for missing or invalid values and dimensions outside the supported limits.
- Automatic quote recalculation as valid inputs change, with debouncing to avoid a request on every keystroke.
- Economy, Standard, and Expedited pricing options.
- A detailed breakdown for the selected option.
- Loading and error feedback.
- Quantity-based discount messaging.

The frontend is being developed against the backend API. Feature completion should be verified against the running application before treating every item above as complete.

## Repository structure

The project is organized into separate backend and frontend applications:

```text
mp-marketplace-ops/
├── backend/
│   ├── src/
│   │   ├── api/
│   │   │   └── routes/
│   │   ├── data/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
├── frontend/
│   ├── app/
│   ├── api/
│   ├── components/
│   ├── hooks/
│   └── ...
├── .gitignore
└── README.md
```

## Business rules and pricing

### Material rates

| Material | Code | Rate |
|---|---|---:|
| Aluminium 6061 | `aluminium-6061` | $0.12/cm³ |
| Stainless Steel 304 | `stainless-304` | $0.30/cm³ |
| Brass C360 | `brass-c360` | $0.25/cm³ |
| POM (Delrin) | `pom` | $0.06/cm³ |

### Machining and setup

- Setup fee: **$50 per order**
- Machining cost: **$8 per part**
- Maximum dimensions: **400 × 400 × 150 mm** (length × width × height)

### Quantity discounts

| Quantity | Discount |
|---:|---:|
| 1–9 | 0% |
| 10–99 | 10% |
| 100 or more | 20% |

The discount applies to the parts subtotal, not the setup fee.

### Lead-time options

| Option | Price multiplier | Delivery estimate |
|---|---:|---:|
| Economy | 0.9× | 10 days |
| Standard | 1.0× | 5 days |
| Expedited | 1.5× | 2 days |

### Calculation

Dimensions are entered in millimetres and converted to cubic centimetres:

```text
Volume (cm³) = length × width × height / 1000

Material cost per part = volume × material rate

Base cost per part = material cost per part + machining cost

Parts subtotal = base cost per part × quantity

Discount = parts subtotal × applicable discount rate

Discounted parts subtotal = parts subtotal − discount

Base order total = discounted parts subtotal + setup fee

Option total = base order total × lead-time multiplier

Unit price = option total / quantity
```

Monetary calculations use decimal arithmetic and are rounded to two decimal places for monetary output.

### Worked example

For Aluminium 6061, dimensions of 50 × 40 × 20 mm, quantity 25, and Standard delivery:

- Volume: 40 cm³
- Material cost per part: $4.80
- Machining cost per part: $8.00
- Base cost per part: $12.80
- Parts subtotal: $320.00
- 10% quantity discount: $32.00
- Setup fee: $50.00
- Standard total: **$338.00**
- Unit price: **$13.52**

## Backend setup

Requirements: Python 3.13 or a compatible supported Python version.

From the repository root, open a terminal:

```powershell
cd backend

python -m venv .venv
.\.venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

Run the API:

```powershell
fastapi dev src/main.py
```

The API should be available at:

```text
http://127.0.0.1:8000
```

FastAPI's interactive API documentation is available at:

```text
http://127.0.0.1:8000/docs
```

### Backend tests

Run from the `backend` directory with the virtual environment activated:

```powershell
python -m pytest -v
```

## Frontend setup

Requirements: Node.js and npm.

In a separate terminal:

```powershell
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

Start the development server:

```powershell
npm run dev
```

Open:

```text
http://localhost:3000
```

Keep the backend running while using the frontend. If the backend URL changes, update `NEXT_PUBLIC_API_BASE_URL` and restart the Next.js development server.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/ops/catalogue/get` | Retrieve the material catalogue and available lead-time options |
| `POST` | `/api/ops/quotes/` | Calculate quote options for the submitted part |

### Quote request

Example request body for the worked example:

```json
{
  "material": "aluminium-6061",
  "quantity": 25,
  "dimensions": {
    "length": 50,
    "width": 40,
    "height": 20
  }
}
```

The quote endpoint returns the available pricing options. API responses use a common response envelope containing `code`, `msg`, `err`, and `data`.

Invalid input, unsupported materials, and dimensions exceeding the configured limits are rejected with appropriate client-error responses.

## Implementation decisions

- **Backend owns pricing:** Material rates, discounts, setup and machining costs, lead-time multipliers, and final quote calculations are maintained by the backend. The frontend collects inputs and presents returned quote data; it should not be the source of truth for prices.
- **Decimal arithmetic:** Decimal calculations are used for money to avoid common floating-point precision issues.
- **Validation at both layers:** The frontend provides immediate feedback while the backend validates requests independently. Backend validation remains authoritative.
- **Debounced quote requests:** The frontend waits briefly after input changes before requesting a new quote, reducing unnecessary API traffic.
- **Out-of-order responses:** The quote hook uses request cancellation and request identity checks so an older response cannot replace a newer quote.
- **Technology choice:** Next.js/React was used for the frontend instead of the Angular framework specified in the assignment. This deviation is explicitly acknowledged.

## Further improvements

Potential follow-up work includes expanding frontend automated tests, improving accessibility, and adding further integration and end-to-end coverage.

## License

This project was created as a technical assignment. No separate open-source license is specified.