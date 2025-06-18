import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import {
  Navbar as MTNavbar,
  MobileNav,
  Typography,
  Button,
  IconButton,
} from '@material-tailwind/react';
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { useDemand } from '../../contexts/DemandContext';

export function Navbar({ brandName, routes, action }) {
  const { demands, loading } = useDemand();
  const [openNav, setOpenNav] = React.useState(false);
  const [showDestinations, setShowDestinations] = React.useState(false);

  React.useEffect(() => {
    window.addEventListener('resize', () => window.innerWidth >= 960 && setOpenNav(false));
  }, []);

  const navItems = [
    { name: 'DESTINATIONS', isDropdown: true },
    { name: 'ABOUT US', path: '/about' },
    { name: 'CONTACT US', path: '/contact' },
  ];

  // Extract unique states with their slugs from demands data
  const getStatesWithSlugs = () => {
    if (!demands || !Array.isArray(demands) || demands.length === 0) return [];
    const stateMap = new Map();

    demands.forEach(demand => {
      if (demand.state && demand.slug) {
        stateMap.set(demand.state, demand.slug);
      }
    });

    return Array.from(stateMap.entries()).map(([state, slug]) => ({
      state,
      slug,
    }));
  };

  const statesWithSlugs = getStatesWithSlugs();

  const navList = (
    <ul className="flex items-center justify-center gap-8">
      {navItems.map(item => (
        <li key={item.name}>
          {item.isDropdown ? (
            <div
              className="relative"
              onMouseEnter={() => setShowDestinations(true)}
              onMouseLeave={() => setShowDestinations(false)}
              onClick={() => setShowDestinations(prev => !prev)}
            >
              <button className="flex items-center gap-1 text-white font-semibold hover:text-gray-200 transition-colors">
                {item.name}
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform ${showDestinations ? 'rotate-180' : ''}`}
                />
              </button>

              {showDestinations && (
                <div className="absolute top-full transform -translate-x-1/2 mt-2 bg-white shadow-lg rounded-lg border border-gray-200 min-w-[600px] z-50">
                  <div className="p-6 grid  gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-orange-500">
                        INDIA TRAVEL PACKAGES
                      </h3>
                      <ul className="space-y-2">
                        {statesWithSlugs.map(({ state, slug }) => (
                          <li key={state}>
                            <Link
                              to={`/${slug}`}
                              className="text-gray-600 hover:text-orange-500 transition-colors block py-1"
                              onClick={() => setShowDestinations(false)}
                            >
                              {state}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to={item.path}
              className="text-white font-semibold hover:text-gray-200 transition-colors"
            >
              {item.name}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* old color ff8c00 */}
      <MTNavbar
        className="px-4 py-2 w-full  rounded-xl"
        style={{
          backgroundColor: 'transparent',
        }}
      >
        <div className="w-full flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img
              src="https://res.cloudinary.com/dcp1ev1uk/image/upload/v1749105174/demamnd_ki4tq1.png"
              alt="Company Logo"
              className="h-12  w-32 "
              style={{
                borderRadius: '10px',
              }}
            />
          </Link>

          <div className="hidden lg:block">{navList}</div>

          <IconButton
            variant="text"
            className="ml-auto h-6 w-6 text-white hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
            ripple={false}
            onClick={() => setOpenNav(!openNav)}
          >
            {openNav ? (
              <XMarkIcon className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Bars3Icon className="h-6 w-6" strokeWidth={2} />
            )}
          </IconButton>
        </div>

        <MobileNav open={openNav}>
          <div className="container mx-auto w-1/2">
            {navItems.map(item => (
              <Typography
                key={item.name}
                as="li"
                variant="small"
                color="white"
                className="p-1 font-normal"
              >
                <Link
                  to={item.path || '#'}
                  className="flex items-center"
                  onClick={() => setOpenNav(false)}
                >
                  {item.name}
                </Link>
              </Typography>
            ))}
          </div>
        </MobileNav>
      </MTNavbar>
    </>
  );
}

Navbar.defaultProps = {
  brandName: 'Material Tailwind React',
  action: (
    <a href="" target="_blank">
      <Button variant="gradient" size="sm" fullWidth>
        Query Now
      </Button>
    </a>
  ),
};

Navbar.propTypes = {
  brandName: PropTypes.string,
  routes: PropTypes.arrayOf(PropTypes.object).isRequired,
  action: PropTypes.node,
};

export default Navbar;
