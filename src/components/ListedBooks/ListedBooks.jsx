import { useEffect, useState } from "react";
import { CiStar } from "react-icons/ci";
import { toast, ToastContainer } from "react-toastify";


const ListedBooks = () => {
  
  const [readList, setReadList] = useState([]);
  const [wishList, setWishList] = useState([]);
const handleRatingIncrease = (book) => {
  const currentRating = parseInt(book.rating);

  if (currentRating >= 5) {
    toast.info("Maximum rating reached.");
    return; 
  };

  const updatedRating = currentRating + 1;

  fetch(`http://localhost:5000/update-book-rating/${book.bookId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ rating: updatedRating }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.modifiedCount > 0) {
        toast.success("Rating updated successfully!");
        setReadList((prev) =>
          prev.map((item) =>
            item._id === book._id ? { ...item, rating: updatedRating } : item
          )
        );
      } else {
        toast.error("Failed to update rating.");
      }
    })
    .catch((error) => {
      console.error(error);
      toast.error("An error occurred.");
    });
};






  useEffect(() => {
    // Read List fetch
    fetch("http://localhost:5000/readlisted-book")
      .then((res) => res.json())
      .then((data) => setReadList(data));

    // Wish List fetch
    fetch("http://localhost:5000/wishlisted-book")
      .then((res) => res.json())
      .then((data) => setWishList(data));
  }, []);



  const handleAddToCart = (book) => {
  const existing = JSON.parse(localStorage.getItem("cart")) || [];
  const isAlreadyAdded = existing.find((item) => item._id === book._id);

  if (!isAlreadyAdded) {
    const updated = [...existing, book];
    localStorage.setItem("cart", JSON.stringify(updated));

    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Added to Card Successfully")
      } else {
    toast.error("Already added to cart!");
      }
};


  return (
    <div className="p-6">
      <h1 className="text-center text-3xl font-bold transform transition-all duration-300 hover:-translate-y-1 mb-6">
        Your Book Lists
      </h1>

      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-green-600 transform transition-all duration-300 hover:-translate-y-1">
          Read List
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {readList.map((book) => (
            <div key={book._id} className="card bg-base-100 shadow-sm">
              <div className="flex">
                <div className="px-4 py-2">
                  <img
                    className="h-72 hover:scale-110 hover:rotate-3"
                    src={book.image}
                    alt=""
                  />
                </div>

                <div className="pt-4 pl-8 pr-4 w-96">
                  <h2 className="card-title">{book.bookName}</h2>
                  <p className="mt-2 mb-2">
                    <span className="font-medium">By:</span> {book.author}
                  </p>
                  <hr />
                  <div className="mt-2 mb-2">
                    <h1 className="font-medium mb-2">tags:</h1>
                    <p className="md:flex">
                      {book.tags.map((tag) => (
                        <ul key={tag}>
                          <p className="badge badge-ghost text-green-500 font-bold">
                            {tag}
                          </p>
                        </ul>
                      ))}
                    </p>
                  </div>
                  <hr />
                  <div className="flex justify-between mt-2">
                    <span className="font-medium">{book.category}</span>
                    <div className="flex items-center gap-2">
                      {book.rating}
                      <CiStar
                        onClick={() => handleRatingIncrease(book)}
                        className="text-xl"
                      />
                      
                    </div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>পৃষ্ঠাঃ {book.totalPages}</span>
                    <span>প্রকাশঃ {book.yearOfPublishing}</span>
                  </div>
                  <div className="flex justify-between mt-3">
                    <button className="border-blue-400 btn py-2 px-3 rounded">
                      <a href="/public/assets/book.pdf">একটু পড়ে দেখুন</a>
                    </button>
                    <button
                      onClick={() => handleAddToCart(book)}
                      className="bg-blue-400 btn hover:bg-blue-200 py-2 px-3 rounded"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4 text-blue-600 transform transition-all duration-300 hover:-translate-y-1">
          Wish List
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wishList.map((book) => (
            <div key={book._id} className="card bg-base-100 shadow-sm">
              <div className="flex">
                <div className="px-4 py-2">
                  <img className="h-72" src={book.image} alt="" />
                </div>

                <div className="pt-4 pl-8 pr-4 w-96">
                  <h2 className="card-title">{book.bookName}</h2>
                  <p className="mt-2 mb-2">
                    <span className="font-medium">By:</span> {book.author}
                  </p>
                  <hr />
                  <div className="mt-2 mb-2">
                    <h1 className="font-medium mb-2">tags:</h1>
                    <p className="md:flex">
                      {book.tags.map((tag) => (
                        <ul key={tag}>
                          <p className="badge badge-ghost text-green-500 font-bold">
                            {tag}
                          </p>
                        </ul>
                      ))}
                    </p>
                  </div>
                  <hr />
                  <div className="flex justify-between mt-2">
                    <span className="font-medium">{book.category}</span>
                    <div className="flex items-center gap-2">
                      {book.rating}
                      <CiStar className="text-xl" />
                    </div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>পৃষ্ঠাঃ {book.totalPages}</span>
                    <span>প্রকাশঃ {book.yearOfPublishing}</span>
                  </div>
                  <div className="flex justify-between mt-3">
                    <button className="border-blue-400 btn py-2 px-3 rounded">
                      একটু পড়ে দেখুন
                    </button>

                    <button
                      onClick={() => handleAddToCart(book)}
                      className="bg-blue-400 btn hover:bg-blue-200 py-2 px-3 rounded"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <ToastContainer></ToastContainer>
      </div>
    </div>
  );
};

export default ListedBooks;
