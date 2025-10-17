from sqlalchemy.orm import Session
from . import models, schemas

# moods
def get_all_moods(db: Session):
    return db.query(models.Mood).all()

def get_mood(db: Session, mood_id: int):
    return db.query(models.Mood).filter(models.Mood.id == mood_id).first()

def get_mood_by_name(db: Session, name: str):
    return db.query(models.Mood).filter(models.Mood.name == name).first()

def create_mood(db: Session, mood: schemas.MoodCreate):
    db_mood = models.Mood(name=mood.name, description=mood.description)
    db.add(db_mood)
    db.commit()
    db.refresh(db_mood)
    # optional initial songs
    for s in mood.songs or []:
        db_song = models.Song(title=s.title, artist=s.artist, url=s.url, mood_id=db_mood.id)
        db.add(db_song)
    db.commit()
    db.refresh(db_mood)
    return db_mood

def update_mood(db: Session, mood_id: int, mood: schemas.MoodCreate):
    db_mood = get_mood(db, mood_id)
    if not db_mood:
        return None
    db_mood.name = mood.name
    db_mood.description = mood.description
    db.commit()
    db.refresh(db_mood)
    return db_mood

def delete_mood(db: Session, mood_id: int):
    m = get_mood(db, mood_id)
    if not m:
        return False
    db.delete(m)
    db.commit()
    return True

# songs
def add_song(db: Session, mood_id: int, song: schemas.SongCreate):
    if not get_mood(db, mood_id):
        return None
    db_song = models.Song(title=song.title, artist=song.artist, url=song.url, mood_id=mood_id)
    db.add(db_song)
    db.commit()
    db.refresh(db_song)
    return db_song

def update_song(db: Session, song_id: int, song: schemas.SongCreate):
    s = db.query(models.Song).filter(models.Song.id == song_id).first()
    if not s:
        return None
    s.title = song.title
    s.artist = song.artist
    s.url = song.url
    db.commit()
    db.refresh(s)
    return s

def delete_song(db: Session, song_id: int):
    s = db.query(models.Song).filter(models.Song.id == song_id).first()
    if not s:
        return False
    db.delete(s)
    db.commit()
    return True

def get_recommendations(db: Session, mood_name: str):
    # simple case-insensitive exact match first, then partial
    m = db.query(models.Mood).filter(models.Mood.name.ilike(mood_name)).first()
    if not m:
        m = db.query(models.Mood).filter(models.Mood.name.ilike(f"%{mood_name}%")).first()
    if not m:
        return []
    return m.songs
99