from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Mood(Base):
    __tablename__ = "moods"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    description = Column(String, nullable=True)
    songs = relationship("Song", back_populates="mood", cascade="all, delete-orphan")

class Song(Base):
    __tablename__ = "songs"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    artist = Column(String, nullable=True)
    url = Column(String, nullable=True)
    mood_id = Column(Integer, ForeignKey("moods.id"))
    mood = relationship("Mood", back_populates="songs")
