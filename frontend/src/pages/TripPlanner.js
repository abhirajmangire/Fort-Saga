import { useState } from "react";
import { useEffect } from "react";

function TripPlanner() {
  useEffect(() => {
  const saved = JSON.parse(localStorage.getItem("tripForts")) || [];
  setSelectedForts(saved);
}, []);

  const forts = ["Raigad",  "Sinhagad",  "Rajgad",  "Torna",  "Pratapgad",
  "Shivneri",  "Panhala",  "Sindhudurg",  "Vijaydurg",  "Lohagad",  "Visapur",
  "Murud-Janjira",  "Harishchandragad",  "Tikona",  "Rajmachi",  "Amber",
  "Mehrangarh",  "Chittorgarh",  "Kumbhalgarh",  "Jaisalmer", "Red Fort",  "Agra Fort",
  "Gwalior",  "Golconda",  "Chitradurga",  "Vellore",  "Bekal",  "Diu",  "Aguada", "Chapora",
  "Daulatabad",  "Bidar",  "Warangal",  "Jhansi",  "Kangra",  "Salher",  "Mulher",  "Alang",
  "Madan",  "Kulang"];

  const graph = {
    Home: { Raigad: 60, Sinhagad: 30, Rajgad: 45, Torna: 50 },
    Raigad: { Sinhagad: 50, Rajgad: 30, Torna: 40, Home: 60 },
    Sinhagad: { Raigad: 50, Rajgad: 20, Torna: 25, Home: 30 },
    Rajgad: { Raigad: 30, Sinhagad: 20, Torna: 15, Home: 45 },
    Torna: { Raigad: 40, Sinhagad: 25, Rajgad: 15, Home: 50 }
  };

  const [search, setSearch] = useState("");
  const [selectedForts, setSelectedForts] = useState([]);
  const [start, setStart] = useState("");
  const [plan, setPlan] = useState([]);
  const [error, setError] = useState("");
  
  // 🔍 Filter forts
  const filteredForts = forts.filter((fort) =>
    fort.toLowerCase().includes(search.toLowerCase())
  );

  // ➕ Add fort (no duplicates)
  const addFort = (fort) => {
    if (!selectedForts.includes(fort)) {
      setSelectedForts([...selectedForts, fort]);
    }
    setSearch("");
  };

  // ❌ Remove fort
  const removeFort = (fort) => {
    setSelectedForts(selectedForts.filter(f => f !== fort));
  };

  // 🧠 Greedy logic
  const normalize = (name) => name.replace(" Fort", "");

const getNearest = (current, remaining) => {
  let nearest = null;
  let min = Infinity;

  const curr = normalize(current);

  for (let f of remaining) {
    const fortName = normalize(f);

    if (graph[curr] && graph[curr][fortName] !== undefined) {
      if (graph[curr][fortName] < min) {
        min = graph[curr][fortName];
        nearest = f;
      }
    }
  }

  return nearest || remaining[0];
};

  const generatePlan = () => {
    if (!start || selectedForts.length === 0) {
      setError("⚠️ Please select forts and starting point");
      return;
    }

    setError("");

    let remaining = [...selectedForts];
    let route = [];
    let current = start;

    if (start !== "Home") {
      route.push(start);
      remaining = remaining.filter(f => f !== start);
    }

    while (remaining.length > 0) {
      const next = getNearest(current, remaining);
      route.push(next);
      current = next;
      remaining = remaining.filter(f => f !== next);
    }

    setPlan(route);
  };

  const resetPlan = () => {
    setSelectedForts([]);
    setPlan([]);
    setStart("");
    setError("");
    localStorage.removeItem("tripForts");
  };
  
  const getTotalDistance = () => {
  let total = 0;

  const normalize = (name) => name.replace(" Fort", "");

  if (start === "Home" && plan.length > 0) {
    total += graph["Home"]?.[normalize(plan[0])] || 0;
  }

  for (let i = 1; i < plan.length; i++) {
    total += graph[normalize(plan[i - 1])]?.[normalize(plan[i])] || 0;
  }

  return total;
};

  const card = {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  };
  const buttonStyle = {
  backgroundColor: "#ff9800",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  fontSize: "14px",
  cursor: "pointer",
  transition: "0.3s",
  marginTop: "10px"
};
const handleHover = (e) => {
  e.target.style.backgroundColor = "#f88800";
};

const handleLeave = (e) => {
  e.target.style.backgroundColor = "#f99800";
};


  return (
  
    <div style={{ display: "flex", height: "100vh" }}>

      {/* LEFT PANEL */}
      <div style={{
        width: "30%",
        padding: "20px",
        background: "#f5f5f5",
        display: "flex",
        flexDirection: "column",
        gap: "20px"
      }}>

        <h2>Trip Planner</h2>

          {/* 🔍 SEARCH */}
        <div style={card}>
          <input
            type="text"
            placeholder="Search fort..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: "94%", padding: "10px" }}
          />

          {search && (
            <div>
              {filteredForts.map((fort, index) => (
                <div
                  key={index}
                  onClick={() => addFort(fort)}
                  style={{ padding: "8px", cursor: "pointer" }}
                >
                  {fort}
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}>
            <h3>Your Trip</h3>

            {selectedForts.length === 0 ? (
              <p>No forts added yet</p>
            ) : (
              selectedForts.map((fort, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "5px"
                  }}
                >
                  <span>{fort}</span>
                  <button onClick={() => removeFort(fort)}>❌</button>
                </div>
              ))
            )}
          </div>

        
         {/* 📍 START */}
        <div style={card}>
          <select
            value={start}
            onChange={(e) => setStart(e.target.value)}
            style={{ width: "100%", padding: "10px" }}
          >
            <option value="">Select Start</option>
            <option value="Home">Home</option>
            {selectedForts.map((f, i) => (
              <option key={i}>{f}</option>
            ))}
          </select>
        </div>

          
       {/* BUTTONS */}
        <button
          onClick={generatePlan}
          style={buttonStyle}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          Generate Plan
        </button>
        <button
          onClick={resetPlan}
          style={{
            ...buttonStyle,
            backgroundColor: "#374151"
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#1F2937"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#374151"}
        >
          Reset
        </button>

        {/* ERROR */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* OUTPUT */}
        <div style={card}>
          <h3>Trip Plan</h3>

          {plan.map((fort, i) => (
            <div key={i}>
              {i === 0 && start === "Home"
                ? `Start → ${fort}`
                : `Day ${i + 1}: ${fort}`}
            </div>
          ))}

          {plan.length > 0 && (
            <h4>Total: {getTotalDistance()} km</h4>
          )}
        </div>

      </div>
       {/* RIGHT PANEL */}
      <div style={{
        width: "70%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>
        Map (future)
      </div>

    </div>
  );
}

export default TripPlanner;