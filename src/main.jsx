import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// global css
import "./Styles/index.css";

// router
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// pages
import Layout from "./Layout.jsx";
import PageNotFound from "./Pages/PageNotFound/PageNotFound.jsx";
import Home from "./Pages/Home/Home.jsx";
import Works from "./Pages/Works/Works.jsx";
import Contact from "./Pages/Contact/Contact.jsx";
import Details from "./Pages/Details/Details.jsx";
import About from "./Pages/About/About.jsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <PageNotFound />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "works",
        element: <Works />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "details/:id",
        element: <Details />,
      },
      {
        path: "*",
        element: <PageNotFound />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>
);
