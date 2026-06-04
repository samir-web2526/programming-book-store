import { useRef, useState } from "react";
import Banner from "../Banner/Banner";
import Books from "../Books/Books";
import { GoSearch } from "react-icons/go";

const Home = () => {
  const [searchText, setSearchText] = useState("");
  const searchRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const text = searchRef.current.value;
    setSearchText(text);
    searchRef.current.value = "";
  };

  return (
    <div>
      <div className="flex justify-center mt-8 gap-4">
        <form onSubmit={handleSearch}>
          <input
            className="rounded-4xl w-96 px-4 py-1 relative"
            type="text"
            ref={searchRef}
            placeholder="search your book"
            name="search"
          />
          <button className="px-6 absolute -ml-14 pt-1.5 hover:text-blue-600 font-medium text-2xl">
            <GoSearch></GoSearch>
          </button>
        </form>
      </div>

      <Banner></Banner>
      <Books searchText={searchText}></Books>
    </div>
  );
};

export default Home;
