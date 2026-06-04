

// import { useEffect, useState } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Cell,
// } from "recharts";

// const PagesToRead = () => {
//   const [readBooks, setReadBooks] = useState([]);

//   const colors = ["#8884d8", "#82ca9d", "#ff7300", "#ff0000", "#00cc99"];

//   useEffect(() => {
//     fetch("http://localhost:5000/readlisted-book")
//       .then((res) => res.json())
//       .then((data) => {
//         const formatted = data.map((book) => ({
//           bookName: book.bookName || "Unnamed Book",
//           totalPages: book.totalPages || 0,
          
//         }));
//         setReadBooks(formatted);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch read listed books", err);
//       });
//   }, []);

//   return (
//     <div className="flex justify-center mt-20">
//       <BarChart
//         width={600}
//         height={300}
//         data={readBooks}
//         margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
//       >
//         <CartesianGrid strokeDasharray="3 3" />
//         <XAxis dataKey="bookName" angle={-20} textAnchor="end" />
//         <YAxis />
//         <Tooltip />
//         <Bar dataKey="totalPages">
//           {readBooks.map((entry, index) => (
//             <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
//           ))}
//         </Bar>
//       </BarChart>
//     </div>
//   );
// };

// export default PagesToRead;
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const PagesToRead = () => {
  const [readBooks, setReadBooks] = useState([]);

  const colors = ["#8884d8", "#82ca9d", "#ff7300", "#ff0000", "#00cc99"];

  // Custom triangle shape function
  const getPath = (x, y, width, height) =>
    `M${x},${y + height}
     C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${
      x + width / 2
    }, ${y}
     C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${
      x + width
    }, ${y + height}
     Z`;

  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
    return <path d={getPath(x, y, width, height)} fill={fill} />;
  };

  useEffect(() => {
    fetch("http://localhost:5000/readlisted-book")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((book) => ({
          bookName: book.bookName || "Unnamed Book",
          totalPages: parseInt(book.totalPages) || 0, // ensure number
        }));
        setReadBooks(formatted);
      })
      .catch((err) => {
        console.error("Failed to fetch read listed books", err);
      });
  }, []);

  return (
    <div className="flex justify-center mt-20">
      <BarChart
        width={600}
        height={300}
        data={readBooks}
        margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="bookName" angle={-20} textAnchor="end" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="totalPages" shape={<TriangleBar />}>
          {readBooks.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Bar>
      </BarChart>
    </div>
  );
};

export default PagesToRead;
