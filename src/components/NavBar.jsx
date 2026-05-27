import { Link } from "react-router-dom";
import React from "react";
import logo from "../assets/logo.png";

function NavBar() {
  return (
    <div className="flex space-x-8 items-center pl-3 py-4">
      <Link to="/">
        <img className="w-[60px] " src={logo} alt="logo" />
      </Link>
      <div className="text-3xl text-blue-500 font-bold space-x-8">
        {/* child will inherit property/style from parent */}
        <Link to="/">Movies</Link>

        <Link to="/watchlist">Watchlist</Link>
      </div>
    </div>
  );
}

export default NavBar;
