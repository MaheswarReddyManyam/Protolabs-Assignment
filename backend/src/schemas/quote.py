from pydantic import BaseModel, Field

class DimensionsDto(BaseModel):
    length: float = Field(gt=0)
    width: float = Field(gt=0)
    height: float = Field(gt=0)

class QuoteDto(BaseModel):
    material: str
    quantity: int = Field(gt=0)
    dimensions: DimensionsDto