import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-white font-bold text-xl">Thot Tank</div>
        <div className="space-x-4">
          <Link to="/" className="text-gray-300 hover:text-white">
            Home
          </Link>
          <Link to="/cource" className="text-gray-300 hover:text-white">
            Cources
          </Link>
          <Link to="/login" className="text-gray-300 hover:text-white bg-white-600 p-2 rounded-md">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;
