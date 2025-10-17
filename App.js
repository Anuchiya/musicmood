import React, { useState } from "react";

function App() {
  // Default moods to show in dropdown
  const defaultMoods = ["Happy", "Sad", "Relaxed", "Energetic"];

  const [moods, setMoods] = useState([]);
  const [mood, setMood] = useState("");
  const [song, setSong] = useState("");
  const [selectedMood, setSelectedMood] = useState("");

  // Add a new mood + song
  const addMood = () => {
    if (!mood || !song) return alert("Please enter both mood and song!");
    const newMood = { id: Date.now(), mood, song };
    setMoods([...moods, newMood]);
    setMood("");
    setSong("");
  };

  // Delete a mood
  const deleteMood = (id) => {
    setMoods(moods.filter((m) => m.id !== id));
  };

  // Recommended songs for selected mood
  const recommendedSongs = moods.filter((m) => m.mood === selectedMood);

  // Unique moods including defaults
  const uniqueMoods = [...new Set([...defaultMoods, ...moods.map((m) => m.mood)])];

  return (
    <div
      style={{
        textAlign: "center",
        minHeight: "100vh",
        background: "linear-gradient(to right, #8ec5fc, #e0c3fc)",
        padding: "50px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ color: "#fff", textShadow: "2px 2px 4px #000" }}>
        🎧 Mood & Song Manager
      </h1>

      {/* Add Mood Section */}
      <div style={{ marginBottom: 30 }}>
        <input
          placeholder="Enter Mood"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "200px",
          }}
        />
        <input
          placeholder="Enter Song"
          value={song}
          onChange={(e) => setSong(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "200px",
          }}
        />
        <button
          onClick={addMood}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#ff6b81",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#ff4757")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#ff6b81")}
        >
          Add
        </button>
      </div>

      {/* Mood Filter / Recommendations */}
      <div style={{ marginBottom: 30 }}>
        <select
          value={selectedMood}
          onChange={(e) => setSelectedMood(e.target.value)}
          style={{ padding: "10px", borderRadius: "8px", width: "250px" }}
        >
          <option value="">-- Select Mood for Recommendations --</option>
          {uniqueMoods.map((mood, idx) => (
            <option key={idx} value={mood}>
              {mood}
            </option>
          ))}
        </select>
      </div>

      {selectedMood && (
        <div style={{ marginBottom: 30 }}>
          <h3>Recommended Songs for "{selectedMood}":</h3>
          {recommendedSongs.length > 0 ? (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {recommendedSongs.map((m) => (
                <li
                  key={m.id}
                  style={{
                    backgroundColor: "#fff",
                    padding: "10px",
                    marginBottom: "10px",
                    borderRadius: "8px",
                    boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  {m.song}
                </li>
              ))}
            </ul>
          ) : (
            <p>No songs added yet for this mood.</p>
          )}
        </div>
      )}

      {/* All Moods List */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "15px",
        }}
      >
        {moods.map((m) => (
          <div
            key={m.id}
            style={{
              backgroundColor: "#fff",
              padding: "15px 20px",
              borderRadius: "12px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              minWidth: "250px",
              position: "relative",
            }}
          >
            <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>{m.mood}</h3>
            <p style={{ margin: 0, color: "#666" }}>{m.song}</p>
            <button
              onClick={() => deleteMood(m.id)}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                border: "none",
                background: "transparent",
                color: "#ff4757",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "16px",
              }}
              onMouseOver={(e) => (e.target.style.color = "#ff6b81")}
              onMouseOut={(e) => (e.target.style.color = "#ff4757")}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
