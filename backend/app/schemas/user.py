from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    age: int = Field(..., gt=0, le=120)
    country: str = Field(..., min_length=1, max_length=100)


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    age: int
    country: str

    class Config:
        from_attributes = True
