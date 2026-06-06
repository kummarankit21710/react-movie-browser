import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import NavBar from "./components/NavBar";
import WatchList from "./components/WatchList";
import Home from "./components/Home";
import { Routes, Route } from "react-router-dom";
import WatchListContextWrapper from "./context/WatchListCont";

function App() {
  return (
    <>
      <NavBar />
      <WatchListContextWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watchlist" element={<WatchList />} />
        </Routes>
      </WatchListContextWrapper>
    </>
  );
}

export default App;
