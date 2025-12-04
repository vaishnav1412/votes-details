import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./home.css";
import { votersData } from "./votersData";

const Body = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("name"); // 'name', 'guardian', 'houseName', 'secId'
  const [filteredVoters, setFilteredVoters] = useState(votersData);

  // Re-run search whenever searchTerm or searchType changes
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredVoters(votersData);
    } else {
      const results = votersData.filter((voter) => {
        const term = searchTerm.toLowerCase();
        
        // Dynamic search based on selected type
        if (searchType === "name") {
          return voter.name.toLowerCase().includes(term);
        } else if (searchType === "guardian") {
          return voter.guardian.toLowerCase().includes(term);
        } else if (searchType === "houseName") {
          return voter.houseName.toLowerCase().includes(term);
        } else if (searchType === "secId") {
          return voter.secId.toLowerCase().includes(term);
        }
        return false;
      });
      setFilteredVoters(results);
    }
  }, [searchTerm, searchType]);

  const handleSearchSubmit = (e) => {
    e.preventDefault(); 
    // The useEffect handles the filtering, this just prevents reload
  };

  const settings = {
    infinite: true,
    speed: 48000,
    slidesToShow: 1,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 400,
  };

  const instructions = [
    "Welcome to UDF 33 Voter Search Portal.",
    "Welcome to UDF 33 Voter Search Portal.",
    "Welcome to UDF 33 Voter Search Portal",
  ];

  // Helper to get placeholder text
  const getPlaceholder = () => {
    switch(searchType) {
      case 'guardian': return "Enter guardian name...";
      case 'houseName': return "Enter house name...";
      case 'secId': return "Enter SEC ID...";
      default: return "Enter voter name...";
    }
  };

  return (
    <div className="">
      <Slider {...settings}>
        {instructions.map((instruction, index) => (
          <div className="w-full" key={index}>
            <h3 className="text-red-700 text-center">{instruction}</h3>
          </div>
        ))}
      </Slider>

      <div className="p-5 mx-auto sm:p-10 md:p-16 bg-gray-200 text-gray-800">
        <div className="flex flex-col max-w-3xl mx-auto overflow-hidden rounded">
          <img
            src="https://img.freepik.com/premium-photo/vote-india-election-background-with-flag_198067-125680.jpg"
            alt=""
            className="w-full h-60 sm:h-96 dark:bg-gray-500 object-cover"
          />
          
          {/* SEARCH SECTION */}
          <div className="md:p-8 p-4 m-4 mx-auto -mt-16 space-y-6 lg:max-w-2xl w-full sm:px-10 sm:mx-12 md:rounded-md rounded-3xl bg-gray-50 shadow-lg relative z-50">
            <div className="h-auto flex flex-col justify-center">
              
              {/* Search Type Toggles */}
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {[
                  { id: 'name', label: 'Name' },
                  { id: 'guardian', label: 'Guardian' },
                  { id: 'houseName', label: 'House Name' },
                  { id: 'secId', label: 'SEC ID' }
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      setSearchType(type.id);
                      setSearchTerm(""); // Optional: clear search on type switch
                    }}
                    className={`px-3 py-1 text-sm rounded-full transition-colors duration-200 border ${
                      searchType === type.id
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              <div className="relative md:p-2 p-1 w-full sm:max-w-2xl sm:mx-auto ">
                <div className="overflow-hidden z-0 rounded-full relative p-2">
                  
                  <form
                    onSubmit={handleSearchSubmit}
                    role="form"
                    className="relative flex z-50 bg-white rounded-full shadow-sm border border-gray-200"
                  >
                    <input
                      type="text"
                      placeholder={getPlaceholder()}
                      className="rounded-full flex-1 md:px-6 p-2 py-4 text-gray-700 focus:outline-none"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button 
                      type="submit"
                      className="bg-indigo-500 text-white rounded-full font-semibold md:px-8 px-4 md:py-4 py-4 hover:bg-indigo-400 focus:bg-indigo-600 focus:outline-none transition duration-300"
                    >
                      Search
                    </button>
                  </form>

                  <div className="glow glow-1 z-10 bg-white absolute"></div>
                  <div className="glow glow-2 z-20 bg-orange-600 absolute"></div>
                  <div className="glow glow-3 z-30 bg-orange-600 absolute"></div>
                  <div className="glow glow-4 z-40 bg-green-500 absolute"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RESULTS SECTION */}
        <div className="container grid grid-cols-1 gap-6 p-4 mx-auto md:grid-cols-4 mt-8">
          
          {filteredVoters.length > 0 ? (
            filteredVoters.map((voter) => (
              <div
                key={voter.secId} 
                className="relative w-full h-auto p-5 bg-white rounded-xl shadow-md border-l-4 border-blue-500 dark:bg-gray-800 dark:border-blue-400
                transform transition-all duration-300 ease-in-out 
                hover:-translate-y-2 hover:shadow-2xl cursor-pointer group"
              >
                {/* Top Section: Serial No & Name */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">
                      Serial No: {voter.serialNo}
                    </p>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white leading-tight group-hover:text-blue-600 transition-colors">
                      {voter.name}
                    </h3>
                  </div>
                  <span className="px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-md dark:bg-blue-900 dark:text-blue-200">
                    {voter.genderAge}
                  </span>
                </div>

                {/* Middle Section: Details Grid */}
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm border-t border-gray-100 dark:border-gray-700 pt-3">
                  <div className="col-span-2">
                    <p className="text-xs text-gray-400 uppercase">Guardian</p>
                    <p className="font-medium text-gray-700 dark:text-gray-300">
                      {voter.guardian}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 uppercase">House Name</p>
                    <p className="font-medium text-gray-700 dark:text-gray-300 truncate" title={voter.houseName}>
                      {voter.houseName}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 uppercase">House No</p>
                    <p className="font-medium text-gray-700 dark:text-gray-300">
                      {voter.houseNo}
                    </p>
                  </div>
                </div>

                {/* Bottom Section: Part Number */}
                <div className="mt-4 flex items-center justify-between">
                    <div className="text-[10px] text-gray-400">
                      {voter.secId}
                    </div>
                  <div className="text-xs font-mono text-gray-400 bg-gray-100 px-2 py-1 rounded dark:bg-gray-700 dark:text-gray-400">
                    PART: {voter.part}
                  </div>
                </div>
              </div>
            ))
          ) : (
            // No Results Found State
            <div className="col-span-1 md:col-span-4 text-center py-10">
              <p className="text-xl text-gray-500 font-semibold">
                No voters found matching "{searchTerm}" in {searchType === 'secId' ? 'SEC ID' : searchType.replace(/([A-Z])/g, ' $1').trim()}.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Body;