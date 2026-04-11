function FortCard({ fort }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "280px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      backgroundColor: "white"
    }}>
      
      <h3 style={{ margin: "0 0 10px 0" }}>
        {fort.name}
      </h3>

      <p style={{ margin: "5px 0", fontWeight: "bold" }}>
        📍 {fort.location}
      </p>

      <p style={{ margin: "5px 0", fontSize: "14px" }}>
        {fort.description}
      </p>

    </div>
  );
}

export default FortCard;