// import React from "react";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Blog from "./pages/Blog";
// import Mentorship from "./pages/Mentorship";
// import Donation from "./pages/Donation";
// // import NotFound from "./pages/NotFound";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Home />,
//   },
//   {
//     path: "/about",
//     element: <About />,
//   },
//   {
//     path: "/blog",
//     element: <Blog />,
//   },
//   {
//     path: "/mentorship",
//     element: <Mentorship />,
//   },
//   {
//     path: "/donation",
//     element: <Donation />,
//   },
//   // {
//   //   path: "*",
//   //   element: <NotFound />,
//   // },
// ]);

// const App = () => {
//   return <RouterProvider router={router} />;
// };

// export default App;

// src/App.jsx
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";


import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Donation from "./pages/Donation";
import Mentorship from "./pages/Mentorship";
import BlogPost from "./pages/BlogPost";
import Landing from "./pages/Landing";

import Conversation from "./pages/Conversation";
import Conferences from "./pages/Conferences";
import Login from "./pages/Login";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "courses", element: <Blog /> },
      { path: "donation", element: <Donation /> },
      
       { path: "blog/:slug", element: <BlogPost /> },
      { path: "community", element: <Mentorship  /> },
      {path: "conversation", element: <Conversation />},
      {path: "conferences", element: <Conferences />},
      {path: "login", element: <Login />},


      { path: "*", element: <h1>404 - Page Not Found</h1> },
    ],
  },
  {
    path: "/landing",
    element: <Landing />, // ✅ separate route without Layout
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
