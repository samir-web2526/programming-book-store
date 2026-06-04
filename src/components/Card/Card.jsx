import { useEffect, useState } from "react";
import { CiStar } from "react-icons/ci";

const Card = () => {
  const [cartBooks, setCartBooks] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartBooks(storedCart);
  }, []);

  return (
    <div>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center mb-6">Your Cart</h1>
        {cartBooks.length === 0 ? (
          <p className="text-center">Cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cartBooks.map((book, index) => (
              <div key={index} className="card bg-base-100 shadow-md p-4">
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
                    <div className="ml-3">
                      <button className="bg-blue-400 py-2 px-2 rounded font-bold mt-3">
                          <a download href="/public/assets/book.pdf">Download PDF</a>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
