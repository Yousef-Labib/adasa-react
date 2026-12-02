import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import StaticPage from "./pages/StaticPage.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:slug", element: <BlogDetails /> },
      { path: "about", element: <StaticPage pageKey="about" /> },
      { path: "terms", element: <StaticPage pageKey="terms" /> },
      { path: "privacy", element: <StaticPage pageKey="privacy" /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
