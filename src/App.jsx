import React, { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home";
import Layout from "./component/Layout";
import About from "./pages/AboutProject";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
  
  const router = createBrowserRouter([
    { 
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/about", element: <About /> },
        { path: "/projects", element: <Projects /> },
        { path: "/contact", element: <Contact /> } 
      ]
    }
  ]);

  return (
    <RouterProvider router={router} />
  );
}

export default App;