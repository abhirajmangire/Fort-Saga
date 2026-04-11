import { useState } from "react";
import fortsData from "../data/fortsData";
import { useNavigate } from "react-router-dom";

function Forts() {
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState(null);
  // Add images dynamically
  const fortsWithImages = fortsData.map((fort, index) => ({
    ...fort,
    image: `https://picsum.photos/400/300?random=${index}`
  }));
  const navigate = useNavigate();
  // Filter logic
  const filtered = fortsWithImages.filter((fort) => {
    const text = search.toLowerCase();

    const combined =
      fort.name + " " + fort.location + " " + fort.description;

    return combined.toLowerCase().includes(text);
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Explore Forts</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search forts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "20px"
        }}
      />

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >
        {filtered.map((fort, index) => (
          <div
          key={index}
          onClick={() => navigate(`/fort/${fort.name}`)}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
          style={{
            background: "#fff",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow:
              hovered === index
                ? "0 8px 20px rgba(0,0,0,0.2)"
                : "0 4px 12px rgba(0,0,0,0.1)",
            transform: hovered === index ? "translateY(-5px)" : "translateY(0)",
            transition: "0.3s",
            display: "flex",
            flexDirection: "column"
          }}
        >
            {/* IMAGE */}
            <img
              src={fort.image}
              alt={fort.name}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                transition: "0.3s",
                transform: hovered === index ? "scale(1.05)" : "scale(1)"
              }}
            />

            {/* CONTENT */}
            <div
                style={{
                padding: "12px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                flex: 1
                }}
            >
                <h3 style={{ margin: 0 }}>{fort.name}</h3>

                <p style={{ margin: 0, color: "#555" }}>
                📍 {fort.location}
                </p>

                {/* LIMIT DESCRIPTION HEIGHT */}
                <p
                style={{
                    margin: 0,
                    fontSize: "14px",
                    color: "#666",
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical"
                }}
                >
                {fort.description}
                </p>

                {/* PUSH BUTTON DOWN */}
                 <div style={{ marginTop: "auto"}}>
                <button
                  onMouseEnter={(e) => (e.target.style.background = "#F88800")}
                  onMouseLeave={(e) => (e.target.style.background = "#F99800")}
                   onClick={(e) => {
                     e.stopPropagation();
                    const existing =
                        JSON.parse(localStorage.getItem("tripForts")) || [];

                    if (!existing.includes(fort.name)) {
                        localStorage.setItem(
                        "tripForts",
                        JSON.stringify([...existing, fort.name])
                        );
                    }

                    alert("Added to Trip ✅");
                    }}
                    style={{
                   
                    padding: "8px",
                    background: "#F99800",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    
                    }}
                >
                    Add to Trip
                </button>
                </div>
            </div>
            </div>
        ))}
      </div>
    </div>
  );
}

export default Forts;