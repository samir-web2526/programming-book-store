import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./components/Root/Root";
import Home from "./components/Home/Home";
import ErrorPage from "./components/ErrorPage/ErrorPage";
import BookDetails from "./components/BookDetails/BookDetails";
import ListedBooks from "./components/ListedBooks/ListedBooks";
import PagesToRead from "./components/PagesToRead/PagesToRead";
import Favourites from "./components/Favourites/Favourites";
import Blogs from "./components/Blogs/Blogs";
import ContextBook from "./components/ContextBook/ContextBook";
import SignUp from "./components/SignUp/SignUp";
import SignIn from "./components/SignIn/SignIn";
import Card from "./components/Card/Card";
import AdminPanel from "./components/AdminPanel/AdminPanel";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/detail/:id",
        element: <BookDetails></BookDetails>,
        // loader: () => fetch("books.json"),
      },
      {
        path: "/list",
        element: <ListedBooks></ListedBooks>,
        // loader: () => fetch("books.json"),
      },
      {
        path: "/visitor-read",
        element: <PagesToRead></PagesToRead>,
        // loader: () => fetch("books.json"),
      },
      {
        path: "/blogs",
        element: <Blogs></Blogs>,
      },
      {
        path:"/sign-up",
        element:<SignUp></SignUp>
      },
      {
        path:"/sign-in",
        element:<SignIn></SignIn>
      },
      {
        path:"/card",
        element:<Card></Card>
      },
      {
        path:"/admin",
        element:<AdminPanel></AdminPanel>
      }
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContextBook>
      <RouterProvider router={router} />
    </ContextBook>
  </StrictMode>
);
