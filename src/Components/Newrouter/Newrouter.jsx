import React from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "../../App";
import Header from "../Header/Header";
import Home from "../Pages/Home/Home";
import Opencard from "../Opencard/Opencard";
import Favorites from "../Pages/Favorites/Favorites";
import Layaout from "../Layaout/Layaout";

export const Newrouter = createBrowserRouter([
  {
    path: "/",
    element: <Layaout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/card/:id",
        element: <Opencard />,
      },

      { path: "/favorites", element: <Favorites /> },
    ],
  },
]);
