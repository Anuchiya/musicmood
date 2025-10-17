from pydantic import BaseModel, HttpUrl, constr
from typing import List, Optional

class SongCreate(BaseModel):
    title: constr(min_length=1)
    artist: Optional[str] = None
    url: Optional[HttpUrl] = None

class SongOut(SongCreate):
    id: int
    class Config:
        orm_mode = True

class MoodCreate(BaseModel):
    name: constr(min_length=1)
    description: Optional[str] = None
    songs: Optional[List[SongCreate]] = []

class MoodOut(BaseModel):
    id: int
    name: str
    description: Optional[str]
    songs: List[SongOut] = []
    class Config:
        orm_mode = True
