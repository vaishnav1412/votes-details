import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from "../../assets/Indian_National_Congress_hand_logo.png";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Clear the authentication token
    localStorage.removeItem("inctoken");
    
    // 2. Redirect back to the login page (root path)
    navigate("/");
  };

  return (
    <div>
      <header className="mb-2 px-4 shadow">
        <div className="relative mx-auto flex max-w-screen-lg  py-4 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center text-2xl font-black ">
            <span className="mr-2 text-3xl text-blue-600">
              <img className='h-12 w-12' src={logo} alt="INC Logo" />
            </span>
            <span>
              UDF 33 DIVISION<br />
              <div className='text-xs text-green-600'>Citizen Information Portal</div>
            </span>
          </div>

          {/* Logout Button Section */}
          <div className="mt-4 sm:mt-0">
            <button 
              onClick={handleLogout}
              className="rounded-xl border-2 border-red-600 px-6 py-1  font-medium text-red-600 hover:bg-red-600 hover:text-white transition-colors duration-300 "
            >
              Logout
            </button>
          </div>

        </div>
      </header>
    </div>
  );
}

export default Navbar;