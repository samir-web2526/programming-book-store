

import { useEffect, useState } from "react";
import { IoIosArrowDropdown } from "react-icons/io";
import Book from "../Book/Book";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [visible, setVisible] = useState(6);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("books.json")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  const handleSeeMore = () => {
    setVisible(filteredBooks.length);
  };

  // ইউনিক ক্যাটেগরির লিস্ট
  const categories = ["All", ...new Set(books.map((book) => book.category))];

  // ফিল্টার করা বই
  const filteredBooks =
    selectedCategory === "All"
      ? books
      : books.filter((book) => book.category === selectedCategory);

  return (
    <div>
      <h1 className="text-center font-bold text-5xl transform transition-all duration-300 hover:-translate-y-1 mt-16 mb-8">
        Books
      </h1>

      <div className="flex justify-center gap-3 mb-6">
        <h1 className="text-2xl font-medium">Sort By Category:</h1>
        <div className="dropdown dropdown-hover">
          <div tabIndex={0} role="button" className="btn">
            <IoIosArrowDropdown />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            {categories.map((category, index) => (
              <li key={index}>
                <a onClick={() => {
                  setSelectedCategory(category);
                  setVisible(6); // ক্যাটেগরি পাল্টালে ৬টি দেখাবে
                }}>
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredBooks.slice(0, visible).map((book) => (
          <Book key={book.bookId} book={book} />
        ))}
      </div>

      {visible < filteredBooks.length && (
        <div className="text-center mt-10 mb-6">
          <button
            onClick={handleSeeMore}
            className="px-6 py-3 mb-6 font-bold text-white bg-green-400 hover:bg-blue-200 hover:text-black btn rounded-lg shadow-xl transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1 active:shadow-inner"
          >
            See More...
          </button>
        </div>
      )}
    </div>
  );
};

export default Books;

