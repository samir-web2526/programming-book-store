

import { useContext } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { BookContext } from "../ContextBook/ContextBook";

const BookDetails = () => {
  const { bookList } = useContext(BookContext);
  const { id } = useParams();

  console.log('book',bookList)
  console.log('id',id)

  const intId = parseInt(id);
  const book = bookList.find(book => parseInt(book.bookId) === intId);


  if (!book) {
    return (
      <div className="text-center mt-10 text-2xl text-red-500">
        Book not found!
      </div>
    );
  }

  const handleReadList = () => {
    fetch("http://localhost:5000/readlisted-book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(book),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.alreadyExists) {
          toast.warning("Already in Read list!");
        } else if (data.insertedId) {
          toast.success("Book added to Read list!");
        }
      })
      .catch(() => toast.error("Something went wrong!"));
  };

  const handleWishList = () => {
    fetch("http://localhost:5000/wishlisted-book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(book),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.inReadList) {
          toast.error("Already in Read list!", {
            position: "top-center",
            autoClose: 2000,
          });
        } else if (data.alreadyExists) {
          toast.warning("Already in Wish list!", {
            position: "top-center",
            autoClose: 2000,
          });
        } else if (data.insertedId) {
          toast.info("Book added to Wish list!", {
            position: "top-center",
            autoClose: 2000,
          });
        }
      });
  };

  return (
    <div>
      <h1 className="text-center font-bold text-5xl mt-6 mb-8">Book Details</h1>
      <div className="grid md:grid-cols-2 gap-8 mt-10 mb-5">
        <div className="bg-base-200 flex justify-center py-20">
          <img
            className="h-96 w-80 hover:scale-125 hover:rotate-6"
            src={book.image}
            alt={book.bookName}
          />
        </div>
        <div className="border border-base-300 rounded px-6">
          <h1 className="text-3xl mt-8 mb-3 font-bold">{book.bookName}</h1>
          <h3 className="font-medium mb-3">By: {book.author}</h3>
          <hr />
          <h3 className="mt-2 mb-2">{book.category}</h3>
          <hr />
          <p className="mt-3">
            <span className="font-medium">Review:</span> {book.review}
          </p>
          <div className="md:flex mt-3 mb-3 gap-5">
            <h3 className="font-medium">Tags:</h3>
            <div className="md:flex gap-2 flex-wrap">
              {book.tags.map((tag, index) => (
                <span key={index} className="text-green-400 badge badge-ghost">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <hr />
          <div className="mt-8">
            <div className="grid grid-cols-2 items-center gap-10">
              <h3>Number of Pages:</h3>
              <h3 className="font-medium">{book.totalPages}</h3>
            </div>
            <div className="grid grid-cols-2 items-center gap-10">
              <h3 className="mt-2 mb-2">Publisher:</h3>
              <h3 className="font-medium mt-2 mb-2">{book.publisher}</h3>
            </div>
            <div className="grid grid-cols-2 items-center gap-10">
              <h3 className="mb-2">Year of Publishing:</h3>
              <h3 className="font-medium mb-2">{book.yearOfPublishing}</h3>
            </div>
            <div className="grid grid-cols-2 items-center gap-10">
              <h3>Rating:</h3>
              <h3 className="font-medium">{book.rating}</h3>
            </div>
          </div>
          <div className="mt-8 mb-6 flex gap-8">
            <button
              onClick={handleReadList}
              className="px-8 py-3 font-bold text-white bg-green-400 hover:bg-blue-200 hover:text-black btn rounded-lg transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              Read
            </button>
            <button
              onClick={handleWishList}
              className="px-6 py-3 font-bold text-white bg-blue-400 hover:bg-green-200 hover:text-black btn rounded-lg transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              Wishlist
            </button>
          </div>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
