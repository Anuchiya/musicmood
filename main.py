from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from models import Base, Mood, Song
import crud

DATABASE_URL = "sqlite:///./database.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Mood & Song Manager")

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/moods/")
def add_mood(name: str, db: Session = Depends(get_db)):
    return crud.create_mood(db, name)

@app.post("/songs/")
def add_song(mood_id: int, name: str, db: Session = Depends(get_db)):
    return crud.create_song(db, mood_id, name)

@app.get("/moods/")
def list_moods(db: Session = Depends(get_db)):
    return crud.get_moods(db)

@app.get("/moods/{mood_name}/songs/")
def list_songs_by_mood(mood_name: str, db: Session = Depends(get_db)):
    return crud.get_songs_by_mood(db, mood_name)

@app.delete("/moods/{mood_id}")
def remove_mood(mood_id: int, db: Session = Depends(get_db)):
    mood = crud.delete_mood(db, mood_id)
    if not mood:
        raise HTTPException(status_code=404, detail="Mood not found")
    return {"message": "Mood deleted"}

@app.delete("/songs/{song_id}")
def remove_song(song_id: int, db: Session = Depends(get_db)):
    song = crud.delete_song(db, song_id)
    if not song:
        raise HTTPException(status_code=404, detail="Song not found")
    return {"message": "Song deleted"}
