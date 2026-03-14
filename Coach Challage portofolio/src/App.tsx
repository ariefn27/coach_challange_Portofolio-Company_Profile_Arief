import Home from "./pages/Home";
import About from "./pages/About";
import Skill from "./pages/Skill";
import Portofolio from "./pages/Portofolio";
import Experience from "./pages/Experience";
import Testimonial from "./pages/testimonial";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Skill />
      <Portofolio />
      <Experience />
      <Testimonial />
      <Contact />
    </>
  );
}
