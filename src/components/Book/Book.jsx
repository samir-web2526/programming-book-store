import { CiStar } from "react-icons/ci";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { FaArrowRight } from "react-icons/fa";

const Book = ({ book }) => {
  const { bookId, image, tags, bookName, author, category, rating } = book;
  return (
    <div>
      {/* <Link to={`/detail/${bookId}`}> */}
      <div className="group card bg-base-100 hover:scale-105 opacity-100 hover:opacity-70 transition-opacity duration-700  hover:bg-gray-400 shadow-sm">
        <figure className="mt-4">
          <img
            className="h-72 md:w-56 hover:rotate-12 rounded"
            src={image}
            alt="Books"
          />
        </figure>
        <div className="card-body">
          <div className="card-actions">
            <div>
              <h1 className="font-medium mb-2">tags:</h1>
              <p className="md:flex">
                {tags.map((tag) => (
                  <ul key={tag}>
                    <p className="badge badge-ghost text-green-500 font-bold">
                      {tag}
                    </p>
                  </ul>
                ))}
              </p>
            </div>
          </div>

          <h2 className="card-title">{bookName}</h2>
          <p>
            <span className="font-medium">By:</span> {author}
          </p>
          <hr />
          <div className="flex justify-between">
            <span className="font-medium">{category}</span>
            <div className="flex items-center gap-2">
              {rating}
              <CiStar className="text-xl" />
            </div>
          </div>
        </div>
        
        <div className="justify-center mb-6 hidden group-hover:flex transition-all duration-300">
          <Link to={`/detail/${bookId}`}>
            <button className="bg-green-400 hover:bg-blue-300 font-medium  flex items-center gap-4 px-6 py-2 rounded-lg">
              View Details <FaArrowRight />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
Book.propTypes = {
  book: PropTypes.object.isRequired,
};
export default Book;
