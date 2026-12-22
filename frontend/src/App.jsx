import React from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import MovieDetails from "./pages/MovieDetails";
import WatchMovie from "./pages/WatchMovie";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main className="main-content">

        <Routes>

          <Route path="/" element={<Landing />} />

          <Route path="/home" element={<Home />} />

          <Route
            path="/movie/:id"
            element={<MovieDetails />}
          />

          <Route
            path="/watch"
            element={<WatchMovie />}
          />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="*" element={<NotFound />} />

        </Routes>

      </main>

      <Footer />
    </>
  );
}

export default App;