import { Routes, Route } from "react-router-dom";
import ScrollToTop from "../utils/ScrollToTop";

import Home from "../pages/Home";
import About from "../pages/About";
import Products from "../pages/Products";
import Teams from "../pages/Teams";
import BlogPage from "../pages/BlogList";
import BlogDetailPage from "../pages/BlogDetail";
import RequestSample from "../pages/RequestSample";
import CreateBlog from "../pages/CreateBlog";

const AppRouter = () => {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogDetailPage />} />
        <Route path="/request-sample" element={<RequestSample />} />
        <Route path="/create-blog" element={<CreateBlog />} />
      </Routes>
    </>
  );
};

export default AppRouter;
