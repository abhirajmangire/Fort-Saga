import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <div style={{
      position: "relative",
      fontFamily: "Poppins, sans-serif",
      backgroundImage: `url(${heroImage})`,
      height: "550px",
      backgroundSize: "cover",
      backgroundPosition: "center"
      
    }}>

      {/* DARK OVERLAY */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.3)"
      }}></div>

      {/* CONTENT */}
      <div style={{
        position: "relative",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        height: "100%",
        paddingLeft: "50px"
      }}>
        <h1 style={{ fontSize: "70px", margin: "0" ,fontWeight: "800",transition: "0.3s"}}>
          FORT SAGA
        </h1>

        <p style={{ fontSize: "30px", margin: "5px 0" }}>
          Explore. Update. Share. Navigate.
        </p>

        <button style={{
          padding: "10px 20px",
          marginTop: "10px",
          width: "150px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#ff9800",
          color: "white",
          cursor: "pointer"
        }}>
          Explore Forts
        </button>
      </div>

    </div>
  );
}

export default Hero;