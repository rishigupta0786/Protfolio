import { BrowserRouter, Routes, Route } from "react-router-dom";
import { About, Contact, Experience, Hero, Navbar, Tech, Projects } from "./components";
import Resume from "./components/Resume";
import Background from "./components/Background";
import Cursor from "./components/Cursor";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScroll from "./components/SmoothScroll";
import Footer from "./components/Footer";
import VelocityMarquee from "./components/ui/VelocityMarquee";

const App = () => (
  <BrowserRouter>
    <SmoothScroll />
    <Preloader />
    <ScrollProgress />
    <Cursor />
    <Background />
    <div className="relative z-10">
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <VelocityMarquee words={["Full-Stack", "React", "Next.js", "TypeScript"]} baseVelocity={-4} />
              <About />
              <Experience />
              <VelocityMarquee words={["Design", "Build", "Ship", "Repeat"]} baseVelocity={4} />
              <Tech />
              <Projects />
              <VelocityMarquee words={["Let's talk", "Say hello", "Work together"]} baseVelocity={-4} />
              <Contact />
            </>
          }
        />
        <Route path="/resume" element={<Resume />} />
      </Routes>
      <Footer />
    </div>
  </BrowserRouter>
);

export default App;
