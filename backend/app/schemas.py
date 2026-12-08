from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, Field

class Product(BaseModel):
    id: int
    name: str
    price: float
    description: str
    image_url: Optional[str] = None
    rating: Optional[float] = None

class OrderIn(BaseModel):
    model_config = ConfigDict(populate_by_name = True)
    first_name: str = Field(alias='firstName', min_length=1)
    last_name: str = Field(alias='lastName', min_length=1)
    payment_method: str = Literal["blik", "card"]
