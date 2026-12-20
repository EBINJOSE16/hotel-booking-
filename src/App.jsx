import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import HotelDetails from "./pages/HotelDetails";
import Cart from "./pages/myBooking";

import "bootstrap/dist/css/bootstrap.min.css";
import "./app.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
       <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;