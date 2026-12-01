import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home/Home";
import Events, {
  EventYear,
  EventDetail,
} from "./Pages/Events/Events";
import Gallery from "./Pages/Gallery/Gallery";
import Contact from "./Pages/Contact/Contact";
import FAQ from "./Pages/Contact/FAQ";
import Board from "./Pages/Board/Board";

import "./App.css";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:year" element={<EventYear />} />

        <Route
          path="/events/:year/:eventId"
          element={<EventDetail />}
        />

        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/board" element={<Board />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;