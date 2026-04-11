import { useState } from "react";
import { Link } from "react-router-dom";
import FortCard from "../components/FortCard";
import Hero from "../components/Hero";

function Home() {
  const [search, setSearch] = useState("");

  const forts = [
  
  {
    name: "Raigad Fort",
    location: "Maharashtra",
    description: "Former capital of the Maratha Empire where Chhatrapati Shivaji Maharaj was crowned in 1674; strategically located in the Sahyadris with strong fortifications and a grand durbar hall."
  },
  {
    name: "Sinhagad Fort",
    location: "Pune, Maharashtra",
    description: "Site of the historic Battle of Sinhagad (1670) where Tanaji Malusare sacrificed his life; known for steep cliffs and strategic importance near Pune."
  },
  {
    name: "Rajgad Fort",
    location: "Maharashtra",
    description: "Served as the initial capital of Shivaji Maharaj for over two decades; known for its massive structure, multiple plateaus, and strong defense system."
  },
  {
    name: "Torna Fort",
    location: "Maharashtra",
    description: "First fort captured by Shivaji Maharaj at the age of 16, marking the beginning of the Maratha Empire; one of the highest forts in Pune district."
  },
  {
    name: "Pratapgad Fort",
    location: "Satara, Maharashtra",
    description: "Famous for the Battle of Pratapgad (1659) where Shivaji Maharaj defeated Afzal Khan; surrounded by dense forests and rugged terrain."
  },
  {
    name: "Shivneri Fort",
    location: "Junnar, Maharashtra",
    description: "Birthplace of Chhatrapati Shivaji Maharaj; a well-fortified hill fort with water reservoirs and ancient structures."
  },
  {
    name: "Panhala Fort",
    location: "Kolhapur, Maharashtra",
    description: "Associated with the siege by Siddhi Johar and the legendary escape of Shivaji Maharaj; one of the largest forts in the Deccan region."
  },
  {
    name: "Sindhudurg Fort",
    location: "Malvan, Maharashtra",
    description: "A naval fort built by Shivaji Maharaj on an island in the Arabian Sea; showcases advanced maritime defense architecture."
  },
  {
    name: "Vijaydurg Fort",
    location: "Maharashtra",
    description: "Important Maratha naval base known as the 'Eastern Gibraltar'; features strong sea defenses and shipbuilding history."
  },
  {
    name: "Lohagad Fort",
    location: "Lonavala, Maharashtra",
    description: "Used as a treasury fort by the Marathas; easily accessible and famous for its distinctive Vinchu Kata (scorpion tail) structure."
  },

  {
    name: "Amber Fort",
    location: "Jaipur, Rajasthan",
    description: "A magnificent Rajput fort-palace known for its artistic Hindu architecture, intricate mirror work, and grand courtyards."
  },
  {
    name: "Mehrangarh Fort",
    location: "Jodhpur, Rajasthan",
    description: "One of the largest forts in India, towering over Jodhpur; known for its imposing walls and rich museum collections."
  },
  {
    name: "Chittorgarh Fort",
    location: "Rajasthan",
    description: "The largest fort in India and a symbol of Rajput bravery, associated with jauhar and legendary rulers like Rani Padmini."
  },
  {
    name: "Kumbhalgarh Fort",
    location: "Rajasthan",
    description: "Famous for its massive wall stretching over 36 km, second only to the Great Wall of China; birthplace of Maharana Pratap."
  },
  {
    name: "Jaisalmer Fort",
    location: "Rajasthan",
    description: "A living fort in the Thar Desert where people still reside; known for its golden sandstone architecture."
  },

  {
    name: "Red Fort",
    location: "Delhi",
    description: "Built by Mughal emperor Shah Jahan in 1648; served as the main residence of Mughal rulers and is now a UNESCO World Heritage Site."
  },
  {
    name: "Purana Qila",
    location: "Delhi",
    description: "An ancient fort believed to be built on the site of Indraprastha; associated with Sher Shah Suri and Humayun."
  },
  {
    name: "Agra Fort",
    location: "Uttar Pradesh",
    description: "A UNESCO World Heritage Site that served as the main residence of the Mughal emperors before Delhi."
  },
  {
    name: "Gwalior Fort",
    location: "Madhya Pradesh",
    description: "Known as the 'Gibraltar of India' due to its invincible structure; has witnessed numerous dynasties."
  },

  {
    name: "Golconda Fort",
    location: "Hyderabad, Telangana",
    description: "Famous for its advanced acoustic system and diamond trade history; once the capital of the Qutb Shahi dynasty."
  },
  {
    name: "Chitradurga Fort",
    location: "Karnataka",
    description: "Known for its unique multi-layered fortifications and seven concentric walls; associated with Onake Obavva."
  },
  {
    name: "Vellore Fort",
    location: "Tamil Nadu",
    description: "Built with massive granite walls and surrounded by a moat; site of the Vellore Mutiny of 1806."
  },
  {
    name: "Bekal Fort",
    location: "Kerala",
    description: "Largest fort in Kerala, located along the Arabian Sea; known for its scenic beauty and keyhole-shaped structure."
  },

  {
    name: "Diu Fort",
    location: "Diu",
    description: "Built by the Portuguese in the 16th century as a strong coastal defense fort with cannons and sea-facing bastions."
  },
  {
    name: "Fort Aguada",
    location: "Goa",
    description: "A well-preserved Portuguese fort that served as a defense against Dutch and Maratha invasions; includes a historic lighthouse."
  },
  {
    name: "Chapora Fort",
    location: "Goa",
    description: "Overlooks the Chapora River and Arabian Sea; popular for its scenic views and historical significance."
  }


  ];

 const filteredForts = forts.filter((fort) => {
  const text = search.toLowerCase();

  const combined =
    fort.name + " " + fort.location + " " + fort.description;

  return combined.toLowerCase().includes(text);
});
const cardStyle = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "12px",
  width: "180px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  cursor: "pointer",
  color: "black",
  fontWeight: "bold",
  textAlign: "center",
  transition: "0.3s",
};
const handleMouseEnter = (e) => {
  e.currentTarget.style.transform = "scale(1.05)";
  e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
};

const handleMouseLeave = (e) => {
  e.currentTarget.style.transform = "scale(1)";
  e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
};
 return (
  <>
   
    <Hero />

    <div style={{ textAlign: "center", padding: "40px" }}>
  <h2>Explore Fort Saga</h2>

  <div style={{
  display: "flex",
  justifyContent: "center",
  gap: "30px",
  marginTop: "20px"
}}>

  <Link to="/forts" style={{ textDecoration: "none" }}>
    <div
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div style={{ fontSize: "30px" }}>🏰</div>
      <div style={{ marginTop: "10px" }}>Explore Forts</div>
    </div>
  </Link>

  <Link to="/trip" style={{ textDecoration: "none" }}>
    <div
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div style={{ fontSize: "30px" }}>🧭</div>
      <div style={{ marginTop: "10px" }}>Plan Trip</div>
    </div>
  </Link>

  <Link to="/feed" style={{ textDecoration: "none" }}>
    <div
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div style={{ fontSize: "30px" }}>🖼️</div>
      <div style={{ marginTop: "10px" }}>Saga Feed</div>
    </div>
  </Link>

</div>
</div>

    <div style={{ textAlign: "center" }}>
      
      <input
        type="text"
        placeholder="Search fort..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          margin: "20px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />
    </div>

    <div style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center"
    }}>
      {filteredForts.map((fort, index) => (
  <FortCard key={index} fort={fort} />
))}
    </div>
  </>
);
}

export default Home;