import { Link } from "react-router-dom";

const HeaderNew = () => {
  return (
    <header className=" mx-auto text-white px-4 py-2 w-full border border-white rounded-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/"> 
          <img
            src="https://res.cloudinary.com/dcp1ev1uk/image/upload/v1749105174/demamnd_ki4tq1.png"
            alt="Company Logo"
            className="h-12  w-32 "
            style={{
                borderRadius: '10px',
            }}
            />
            </Link>
        </div>

        <div className="flex items-center  gap-10">
            <Link to="/" className="text-lg text-white font-bold hover:text-gray-200 transition-colors"> 
            Destinations
            </Link>
            <Link to="/" className="text-xl text-white font-semibold hover:text-gray-200 transition-colors"> 
            About Us
            </Link>
            <Link to="/" className="text-xl text-white font-semibold hover:text-gray-200 transition-colors"> 
            Contact Us
            </Link>
        </div>
      </div>
    </header>
  );
};

export default HeaderNew;
