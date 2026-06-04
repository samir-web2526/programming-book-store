import { Link, NavLink, useLocation } from "react-router-dom";
import "./Header.css";
import { useContext, useEffect, useState } from "react";
import { MdAddShoppingCart } from "react-icons/md";
import { BookContext } from "../ContextBook/ContextBook";

const Header = () => {
  const { user, signUpUser } = useContext(BookContext);
  const location = useLocation();
  const [activeRoute, setActiveRoute] = useState(location.pathname);
  const [cartCount, setCartCount] = useState(0); // 🔢 Cart count state

  const handleLogOut = () => {
    signUpUser()
      .then(() => console.log("user login successfully"))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    setActiveRoute(location.pathname);

    // Load initial cart data from localStorage
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(storedCart.length);

    // Listener function for cart update
    const updateCartCount = () => {
      const updatedCart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(updatedCart.length);
    };

    // Add custom event listener for cart update
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, [location]);
  
  const links = (
    <>
      <NavLink
        className={`px-6 py-3 font-bold  hover:bg-blue-100 btn rounded-lg  transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1  ${activeRoute === "/" ? "btn activeRoute" : "btn"}`}
        to={"/"}
      >
        Home
      </NavLink>
      
      <NavLink
        className={` px-6 py-3 font-bold  hover:bg-blue-100  btn rounded-lg  transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1  ${activeRoute === "/list" ? "btn activeRoute" : "btn"}`}
        to={"/list"}
      >
        Listed Books
      </NavLink>
      <NavLink
        className={` px-6 py-3 font-bold  hover:bg-blue-100  btn rounded-lg  transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
          activeRoute === "/visitor-read" ? "btn activeRoute" : "btn"
        }`}
        to={"/visitor-read"}
      >
        Pages To Read
      </NavLink>
      <NavLink
        className={` px-6 py-3 font-bold  hover:bg-blue-100  btn rounded-lg transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl  ${activeRoute === "/blogs" ? "btn activeRoute" : "btn"}`}
        to={"/blogs"}
      >
        Blogs
      </NavLink>
      <NavLink
        className={` px-6 py-3 font-bold  hover:bg-blue-100  btn rounded-lg transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl  ${activeRoute === "/blogs" ? "btn activeRoute" : "btn"}`}
        to={"/admin"}
      >
        Admin Panel
      </NavLink>
      <div className="ml-40 flex gap-5">
        <NavLink className={`px-6 py-3 font-bold text-white bg-green-400 hover:bg-blue-200 hover:text-black btn rounded-lg  transform transition-all duration-300 hover:-translate-y-1  hover:shadow-2xl" ${
            activeRoute === "/sign-up" ? "btn activeRoute" : "btn"
          }`}
          to={"/sign-up"}
        >
          Sign Up
        </NavLink>

        
          
          {user ? (
            <>
              <a
                onClick={handleLogOut}
                className="px-6 py-3 font-bold text-white bg-red-400 hover:bg-blue-200 hover:text-black  btn rounded-lg  transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl "
                
                title={user.email} 
              >
                Sign Out
              </a>
            </>
          ) : (
            <>
              <Link to={"/sign-in"}>
                <button className="px-6 py-3 font-bold text-white bg-blue-400 hover:bg-green-200 hover:text-black btn rounded-lg shadow-xl transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1 active:shadow-inner">Sign In</button>
              </Link>
            </>
          )}
      

       
        <NavLink
          className={`relative px-6 py-3 font-bold  hover:bg-blue-100  btn rounded-lg  transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1 active:shadow-inner ${
            activeRoute === "/card" ? "btn activeRoute" : "btn"
          }`}
          to={"/card"}
        >
          <MdAddShoppingCart className="text-2xl" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </NavLink>
      </div>
    </>
  );

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-54 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <h1 className="font-bold ml-3  hover:text-4xl text-3xl invisible md:visible">
            P-Book Store
          </h1>
        </div>
        <div className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal flex gap-3 px-1">{links}</ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
