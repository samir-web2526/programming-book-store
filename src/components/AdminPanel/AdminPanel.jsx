

const AdminPanel = () => {

    const handleAddBook =(e)=>{
        e.preventDefault();
        const bookId = e.target.bookId.value;
        const bookName = e.target.bookName.value;
        const author = e.target.author.value;
        const image = e.target.image.value;
        const review = e.target.review.value;
        const totalPages = e.target.totalPages.value;
        const rating = e.target.rating.value;
        const category = e.target.category.value;
        // const tags = e.target.tags.value;
        const tags = e.target.tags.value.split(',').map(tag => tag.trim());
        const publisher = e.target.publisher.value;
        const yearOfPublishing = e.target.yearOfPublishing.value;

        const newBook = {bookId,bookName,author,image,review,totalPages,rating,category,tags,publisher,yearOfPublishing}

        console.log(newBook)

        fetch('http://localhost:5000/book-list',{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(newBook)
        })
        .then(res=>res.json())
        .then(data=>{
            console.log(data)
        })

        
    }
  return (
    <div className="flex flex-col items-center bg-blue-100">
        <h1>Add Book</h1>
      <form onSubmit={handleAddBook}>
        <div>
            <div>
                <fieldset className="fieldset">
              <legend className="fieldset-legend">Book Id</legend>
              <input type="number" name="bookId" className="input w-full" placeholder="Type here" />
            </fieldset>
            </div>
          <div className="flex gap-16">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Book Name</legend>
              <input type="text" name="bookName" className="input w-80" placeholder="Type here" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Author Name</legend>
              <input type="text" name="author" className="input w-80" placeholder="Type here" />
            </fieldset>
          </div>
          <div className="flex gap-16">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Image Url</legend>
              <input type="text" name="image" className="input w-80" placeholder="Type here" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Book Reveiw</legend>
              <input type="text" name="review" className="input w-80" placeholder="Type here" />
            </fieldset>
          </div>
          <div className="flex gap-16">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Number of Pages</legend>
              <input type="number" name="totalPages" className="input w-80" placeholder="Type here" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Book Rating</legend>
              <input type="text" name="rating" className="input w-80" placeholder="Type here" />
            </fieldset>
          </div>
          <div className="flex gap-16">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Category of Book</legend>
              <input type="text" name="category" className="input w-80" placeholder="Type here" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Tags</legend>
              <input type="text" name="tags" className="input w-80" placeholder="Type here" />
            </fieldset>
          </div>
          <div className="flex gap-16">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Book Publisher</legend>
              <input type="text" name="publisher" className="input w-80" placeholder="Type here" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Year of Publishing</legend>
              <input type="text" name="yearOfPublishing" className="input w-80" placeholder="Type here" />
            </fieldset>
          </div>
          <div className="bg-green-300 py-2 text-center mt-3 mb-3">
            <button>Add Book</button>
          </div>
          
        </div>
      </form>
    </div>
  );
};

export default AdminPanel;
