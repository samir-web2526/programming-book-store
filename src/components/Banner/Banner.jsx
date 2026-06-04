import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BookContext } from "../ContextBook/ContextBook";

const Banner = () => {
  const { user } = useContext(BookContext);
  const navigate = useNavigate();
  const handleListButton = () => {
    if (user) {
      navigate("/list");
    } else {
      navigate("/sign-in");
    }
  };
  return (
    <div>
      <div className="bg-base-200 grid md:grid-cols-3 items-center mt-6 py-6 md:py-20">
        <div className="md:col-span-2 mx-2 md:mx-30">
          <p className="text-6xl mb-8 font-bold transform transition-all duration-300 hover:-translate-y-1">
            Books to freshen up <br /> your bookshelf
          </p>
          <button
            onClick={handleListButton}
            className="px-6 py-3 mb-6 font-bold text-white bg-green-400 hover:bg-blue-200 hover:text-black btn rounded-lg shadow-xl transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1 active:shadow-inner"
          >
            View The List
          </button>
        </div>
        <div>
          <img
            className="pr-16  opacity-100 hover:opacity-70 transition-opacity duration-700  hover:rotate-16 hover:scale-105"
            src={"/assets/banner2.jpg"}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};
export default Banner;
