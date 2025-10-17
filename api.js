import axios from "axios";

const BASE = "http://127.0.0.1:8000";

export const fetchMoods = () => axios.get(`${BASE}/moods`).then(r => r.data);
export const createMood = payload => axios.post(`${BASE}/moods`, payload).then(r => r.data);
export const addSongToMood = (moodId, payload) => axios.post(`${BASE}/moods/${moodId}/songs`, payload).then(r => r.data);
export const deleteMood = id => axios.delete(`${BASE}/moods/${id}`).then(r => r.data);
export const deleteSong = id => axios.delete(`${BASE}/songs/${id}`).then(r => r.data);
export const recommend = moodName => axios.get(`${BASE}/recommend/${encodeURIComponent(moodName)}`).then(r => r.data);





