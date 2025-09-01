import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { useDemand } from "../../contexts/DemandContext";

const Navbar = () => {
  const { demands } = useDemand();
  const [openNav, setOpenNav] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeLink, setActiveLink] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Extract unique states
  const statesWithSlugs = demands
    ? Array.from(
        new Map(
          demands
            .filter(d => d.state && d.slug)
            .map(d => [d.state, d.slug])
        ).entries()
      ).map(([state, slug]) => ({ state, slug }))
    : [];

  // Debug: Log the states being extracted
  console.log('Navbar - Available demands:', demands);
  console.log('Navbar - Available states:', statesWithSlugs);
  console.log('Navbar - States count:', statesWithSlugs.length);

  const navItems = [
    { name: "DESTINATIONS", isDropdown: true },
    { name: "ABOUT US", path: "/about" },
    { name: "CONTACT US", path: "/contact" },
  ];

  return (
    <nav className={`fixed w-full z-[9999] top-0 left-0 navbar-smooth border-b border-white/20 shadow-lg overflow-visible ${
      isScrolled ? 'navbar-scrolled' : 'navbar-dark'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 overflow-visible">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="https://res.cloudinary.com/dcp1ev1uk/image/upload/v1749105174/demamnd_ki4tq1.png"
            alt="Logo"
            className="h-14 w-32 rounded-lg"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-white font-semibold overflow-visible">
          {navItems.map(item => (
            <li
              key={item.name}
              className="relative group overflow-visible"
            >
              {item.isDropdown ? (
                <div
                  className="relative"
                  onMouseEnter={() => setShowDropdown(true)}
                  onMouseLeave={() => setShowDropdown(false)}
                >
                  <button 
                    className="flex items-center gap-1 text-white hover:text-orange-400 transition-colors duration-300"
                    onClick={() => setShowDropdown(!showDropdown)}
                  >
                    {item.name}
                    <ChevronDownIcon
                      className={`h-4 w-4 transition-transform duration-300 ${
                        showDropdown ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Mega Dropdown */}
                  {showDropdown && (
                    <>
                      {/* Invisible bridge to prevent dropdown from closing */}
                      <div className="absolute top-full left-0 right-0 h-3 bg-transparent" />
                      
                      <div 
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[350px] rounded-xl bg-white/80 backdrop-blur-md shadow-xl border border-white/40 transition-all duration-300 z-[9999]"
                        onMouseEnter={() => setShowDropdown(true)}
                        onMouseLeave={() => setShowDropdown(false)}
                      >
                        <div className="p-4">
                          <h3 className="text-orange-500 font-bold mb-3">
                            INDIA TRAVEL PACKAGES
                          </h3>
                          {statesWithSlugs.length > 0 ? (
                            <ul className="flex flex-col gap-2">
                              {statesWithSlugs.map(({ state, slug }) => (
                                <li key={state}>
                                  <Link
                                    to={`/${slug}`}
                                    className="block px-3 py-2 rounded-md text-gray-700 hover:text-orange-500 hover:bg-orange-50 transition-colors cursor-pointer"
                                    onClick={() => {
                                      setShowDropdown(false);
                                      console.log('Navigating to:', `/${slug}`);
                                    }}
                                  >
                                    {state}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="p-4">
                              <div className="text-gray-500 text-sm py-2 text-center">
                                {demands ? 'No destinations available' : 'Loading destinations...'}
                              </div>
                              {/* Fallback destinations for testing */}
                              <div className="mt-3 pt-3 border-t border-gray-200">
                                <div className="text-xs text-gray-400 mb-2">Quick Links:</div>
                                <ul className="flex flex-col gap-1">
                                  <li>
                                    <Link
                                      to="/india/himachal-pradesh-tour-packages"
                                      className="block px-3 py-2 rounded-md text-gray-700 hover:text-orange-500 hover:bg-orange-50 transition-colors cursor-pointer"
                                      onClick={() => setShowDropdown(false)}
                                    >
                                      Himachal Pradesh
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="/india/meghalaya-tour-packages"
                                      className="block px-3 py-2 rounded-md text-gray-700 hover:text-orange-500 hover:bg-orange-50 transition-colors cursor-pointer"
                                      onClick={() => setShowDropdown(false)}
                                    >
                                      Meghalaya
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`transition-all hover:text-orange-500 ${
                    activeLink === item.name ? "text-orange-500" : ""
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div className="hidden lg:block">
          <Link to="/query">
            <button className="bg-gradient-to-r from-orange-400 to-yellow-400 px-4 py-2 rounded-lg font-semibold text-white shadow-lg hover:scale-105 transform transition-all hover:shadow-xl">
              Query Now
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <button onClick={() => setOpenNav(!openNav)}>
            {openNav ? (
              <XMarkIcon className="h-6 w-6 text-white" />
            ) : (
              <Bars3Icon className="h-6 w-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {openNav && (
        <div className="lg:hidden bg-white/80 backdrop-blur-md border-t border-white/40 shadow-md transition-all">
          <ul className="flex flex-col gap-2 p-4">
            {navItems.map(item => (
              <li key={item.name} className="relative">
                {item.isDropdown ? (
                  <>
                    <button
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="w-full flex justify-between px-3 py-2 font-semibold text-gray-700 rounded-md hover:bg-orange-50 hover:text-orange-500 transition"
                    >
                      {item.name}
                      <ChevronDownIcon
                        className={`h-4 w-4 transition-transform ${
                          showDropdown ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {showDropdown && (
                      <ul className="mt-2 pl-4 flex flex-col gap-1">
                        {statesWithSlugs.length > 0 ? (
                          statesWithSlugs.map(({ state, slug }) => (
                            <li key={state}>
                              <Link
                                to={`/${slug}`}
                                className="block px-2 py-1 text-gray-700 rounded-md hover:text-orange-500 hover:bg-orange-50 transition"
                                onClick={() => {
                                  setOpenNav(false);
                                  setShowDropdown(false);
                                  console.log('Mobile - Navigating to:', `/${slug}`);
                                }}
                              >
                                {state}
                              </Link>
                            </li>
                          ))
                        ) : (
                          <>
                            <div className="text-gray-500 text-xs py-2">
                              {demands ? 'No destinations available' : 'Loading destinations...'}
                            </div>
                            {/* Fallback destinations for mobile */}
                            <div className="mt-2 pt-2 border-t border-gray-200">
                              <div className="text-xs text-gray-400 mb-2">Quick Links:</div>
                              <li>
                                <Link
                                  to="/india/himachal-pradesh-tour-packages"
                                  className="block px-2 py-1 text-gray-700 rounded-md hover:text-orange-500 hover:bg-orange-50 transition"
                                  onClick={() => {
                                    setOpenNav(false);
                                    setShowDropdown(false);
                                  }}
                                >
                                  Himachal Pradesh
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="/india/meghalaya-tour-packages"
                                  className="block px-2 py-1 text-gray-700 rounded-md hover:text-orange-500 hover:bg-orange-50 transition"
                                  onClick={() => {
                                    setOpenNav(false);
                                    setShowDropdown(false);
                                  }}
                                >
                                  Meghalaya
                                </Link>
                              </li>
                            </div>
                          </>
                        )}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.path}
                    className="block px-3 py-2 rounded-md text-gray-700 font-semibold hover:text-orange-500 hover:bg-orange-50 transition"
                    onClick={() => setOpenNav(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link to="/query">
                <button className="w-full bg-gradient-to-r from-orange-400 to-yellow-400 px-4 py-2 rounded-lg font-semibold text-white shadow-lg hover:scale-105 transform transition-all">
                  Query Now
                </button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
