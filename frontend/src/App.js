import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Forts from "./pages/Forts";
import TripPlanner from "./pages/TripPlanner";
import SagaFeed from "./pages/SagaFeed";
import FortDetails from "./pages/FortDetails";
import Navbar from "./components/Navbar";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/forts" element={<Forts />} />
        <Route path="/trip" element={<TripPlanner />} />
        <Route path="/feed" element={<SagaFeed />} />
        <Route path="/fort/:name" element={<FortDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;