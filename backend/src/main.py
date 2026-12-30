from fastapi import FastAPI, Request, status
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import HTTPException, RequestValidationError
from .dto import api_response, ApiException

@asynccontextmanager
async def lifespan(app: FastAPI):
    # print("Application starting")
    yield
    # print("Application shutting down")

app = FastAPI(lifespan=lifespan)

# origins = ["http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Exception Handlers

##1. Register HTTPException handler
@app.exception_handler(HTTPException)
async def handle_httpexception(request: Request, exc: HTTPException):
    return api_response(code=exc.status_code, msg="Request failed", err=str(exc.detail))

##2. Register Request Validation Exception Handler
@app.exception_handler(RequestValidationError)
async def handle_requestvalidationerror(request: Request, exc: RequestValidationError):
    return api_response(code=status.HTTP_422_UNPROCESSABLE_CONTENT, msg="Unprocessible Entity", err="invalid_payload", data=exc.errors())

## Custom Exception Handler
@app.exception_handler(ApiException)
async def handle_app_exception(request: Request, exc: ApiException):
    return api_response(code=exc.code, msg=exc.msg, err=exc.err, data=exc.data)

from .api.routes.catalogue import catalogue_router
from .api.routes.quotes import quotes_router

app.include_router(catalogue_router, prefix="/api/ops")
app.include_router(quotes_router, prefix="/api/ops")

@app.get("/health")
async def health():
    return {"status": "ok"}