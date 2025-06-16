import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import {
  Navbar as MTNavbar,
  MobileNav,
  Typography,
  Button,
  IconButton,
} from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export function Navbar({ brandName, routes, action }) {
  const [openNav, setOpenNav] = React.useState(false);

  React.useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpenNav(false)
    );
  }, []);

  const navList = (
    <ul className="mb-2 mt-1 flex flex-col gap-1 text-inherit lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-4">
      {routes.map(({ name, path, icon, href, target }) => (
        <Typography
          key={name}
          as="li"
          variant="small"
          color="inherit"
          className="capitalize"
        >
          {href ? (
            <a
              href={href}
              target={target}
              className="flex items-center gap-1 p-1 font-medium hover:text-blue-500 transition-colors"
            >
              {icon &&
                React.createElement(icon, {
                  className: "w-[16px] h-[16px] opacity-75 mr-1",
                })}
              {name}
            </a>
          ) : (
            <Link
              to={path}
              target={target}
              className="flex items-center gap-1 p-1 font-medium hover:text-blue-500 transition-colors"
            >
              {icon &&
                React.createElement(icon, {
                  className: "w-[16px] h-[16px] opacity-75 mr-1",
                })}
              {name}
            </Link>
          )}
        </Typography>
      ))}
    </ul>
  );

  return (
    <MTNavbar color="white" className="p-2 shadow-md">
      <div className="container mx-auto flex items-center justify-between text-black">
        <Link to="/">
          <img 
            src="https://plutotours.in/wp-content/uploads/2025/03/cropped-Black-Modern-Business-Logo2-96x26-1.png"
            alt="Company Logo"
            className="h-6 mr-3"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-4">
         
          <a
            href="https://www.material-tailwind.com/blocks?ref=mtkr"
            target="_blank"
            className="mx-2"
          >
            <Button variant="text" size="sm" color="black" className="font-medium">
              082788 25471
            </Button>
          </a>
          {React.cloneElement(action, {
            className: "hidden lg:inline-block",
          })}
        </div>
        <IconButton
          variant="text"
          size="sm"
          color="black"
          className="ml-auto text-inherit hover:bg-gray-100 lg:hidden"
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? (
            <XMarkIcon strokeWidth={2} className="h-5 w-5" />
          ) : (
            <Bars3Icon strokeWidth={2} className="h-5 w-5" />
          )}
        </IconButton>
      </div>
      <MobileNav
        className="rounded-lg bg-white px-4 py-2 shadow-lg"
        open={openNav}
      >
        <div className="container mx-auto space-y-2 bg-white">
          {navList}
          <a
            href="https://www.material-tailwind.com/blocks/react?ref=mtkr"
            target="_blank"
            className="mb-2 block"
          >
            <Button variant="text" size="sm" color="black" fullWidth className="font-medium">
              082788 25471
            </Button>
          </a>
          {React.cloneElement(action, {
            className: "w-full block",
          })}
        </div>
      </MobileNav>
    </MTNavbar>
  );
}

Navbar.defaultProps = {
  brandName: "Material Tailwind React",
  action: (
    <a
      href=""
      target="_blank"
    >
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

Navbar.displayName = "/src/widgets/layout/navbar.jsx";

export default Navbar;
