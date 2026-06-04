import { useContext, useState } from "react";
import { IoIosArrowDropdown } from "react-icons/io";
import Book from "../Book/Book";
import { BookContext } from "../ContextBook/ContextBook";

const Books = ({ searchText }) => {
  const { bookList } = useContext(BookContext);

  const [visible, setVisible] = useState(6);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBooks = bookList.filter((book) => {
    const matchCategory =
      selectedCategory === "All" || book.category === selectedCategory;
    const matchSearch = book.bookName
      .toLowerCase()
      .includes(searchText.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleSeeMore = () => {
    setVisible(bookList.length);
  };

  const categories = ["All"];
  bookList.forEach((book) => {
    if (!categories.includes(book.category)) {
      categories.push(book.category);
    }
  });

  return (
    <div>
      <h1 className="text-center font-bold text-5xl mt-16 mb-8">Books</h1>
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
                <button onClick={() => setSelectedCategory(category)}>
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredBooks.slice(0, visible).map((book) => (
          <Book key={book.id || book.bookId} book={book} />
        ))}
      </div>
      {visible < filteredBooks.length && (
        <div className="text-center mt-10 mb-6">
          <button
            onClick={handleSeeMore}
            className="px-6 py-3 mb-6 font-bold text-white bg-green-400 hover:bg-blue-200 hover:text-black btn rounded-lg shadow-xl"
          >
            See More...
          </button>
        </div>
      )}
    </div>
  );
};

export default Books;
