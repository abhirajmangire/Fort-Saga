import { useParams } from "react-router-dom";
import fortsData from "../data/fortsData";

function FortDetails() {
  const { name } = useParams();

  const fort = fortsData.find(
    (f) => f.name.toLowerCase() === name.toLowerCase()
  );

  if (!fort) return <h2>Fort not found</h2>;

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>

      {/* HERO SECTION */}
      <div style={{ position: "relative" }}>
        <img
          src={`https://picsum.photos/1200/500?random=${fort.name}`}
          alt={fort.name}
          style={{
            width: "100%",
            height: "400px",
            objectFit: "cover"
          }}
        />

        {/* OVERLAY */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "30px",
            color: "white"
          }}
        >
          <h1 style={{ margin: 0 }}>{fort.name}</h1>
          <p style={{ margin: 0 }}>📍 {fort.location}</p>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: "900px", margin: "20px auto" }}>

        {/* DESCRIPTION CARD */}
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            marginBottom: "20px"
          }}
        >
          <h2>About</h2>
          <p style={{ lineHeight: "1.6" }}>
            {fort.description}
          </p>
        </div>

        {/* ACTION BUTTON */}
        <button
          onClick={() => {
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
            padding: "12px 20px",
            background: "#F99800",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Add to Trip
        </button>

      </div>
    </div>
  );
}

export default FortDetails;