import React, { useState, useEffect } from "react";

function App() {
  const [events, setEvents] = useState([]);
  const [filteredCategory, setFilteredCategory] = useState("all");
  const [name, setName] = useState("");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");

  const daysInMonth = (month, year) => {
    if (!month || !year) return 31;
    return new Date(year, month, 0).getDate();
  };

  const addEvent = () => {
    if (!name || !month || !day || !year || !category) return;

    const fullDate = `${month}/${day}/${year}`;
    setEvents([...events, { name, date: fullDate, category }]);

    setName("");
    setMonth("");
    setDay("");
    setYear("");
    setCategory("");
  };

  const deleteEvent = (indexToDelete) => {
    const updated = events.filter((_, index) => index !== indexToDelete);
    setEvents(updated);
  };

  // Category colors
  const categoryColors = {
    "athletic events": "#007bff",
    "academic": "#ffc107",
    "pre-professional": "#6c757d",
    "social bonding": "#28a745",
    "performance": "#00008b",
  };

  // Sort events by date (ascending)
  const sortedEvents = [...events].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateA - dateB;
  });

  // Apply category filter
  const displayedEvents =
    filteredCategory === "all"
      ? sortedEvents
      : sortedEvents.filter((e) => e.category === filteredCategory);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Event Tracker</h1>

      {/* Event input */}
      <div style={{ marginBottom: 10 }}>
        <input
          placeholder="Event name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: 10 }}
        />
        <select
          value={month}
          onChange={(e) => {
            setMonth(e.target.value);
            setDay("");
          }}
          style={{ marginRight: 5 }}
        >
          <option value="">Month</option>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
          style={{ marginRight: 5 }}
          disabled={!month || !year}
        >
          <option value="">Day</option>
          {month &&
            year &&
            Array.from({ length: daysInMonth(month, year) }, (_, i) => i + 1).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
        </select>
        <select
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            setDay("");
          }}
          style={{ marginRight: 10 }}
        >
          <option value="">Year</option>
          {Array.from({ length: 12 }, (_, i) => 2024 + i).map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ marginRight: 10 }}
        >
          <option value="">Select category</option>
          <option value="pre-professional">Pre-professional</option>
          <option value="social bonding">Social bonding</option>
          <option value="athletic events">Athletic events</option>
          <option value="performance">Performance</option>
          <option value="academic">Academic</option>
        </select>
        <button onClick={addEvent}>Add</button>
      </div>

      {/* Filter by category */}
      <div style={{ marginBottom: 20 }}>
        <label>Filter by category: </label>
        <select
          value={filteredCategory}
          onChange={(e) => setFilteredCategory(e.target.value)}
        >
          <option value="all">All</option>
          <option value="pre-professional">Pre-professional</option>
          <option value="social bonding">Social bonding</option>
          <option value="athletic events">Athletic events</option>
          <option value="performance">Performance</option>
          <option value="academic">Academic</option>
        </select>
      </div>

      <h2>Saved Events</h2>
      <ul style={{ padding: 0 }}>
        {displayedEvents.map((e, index) => (
          <li
            key={index}
            style={{
              listStyle: "none",
              marginBottom: 8,
              padding: 10,
              borderRadius: 8,
              backgroundColor: categoryColors[e.category] || "#ccc",
              color: "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>{e.name}</strong> — {e.date} — {e.category}
            </div>
            <button
              onClick={() => deleteEvent(events.indexOf(e))}
              style={{
                marginLeft: 10,
                background: "red",
                color: "white",
                border: "none",
                padding: "4px 8px",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

