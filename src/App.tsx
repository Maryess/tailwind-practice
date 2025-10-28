import About from "./components/About.js";
import Contact from "./components/Contact.js";
import Features from "./components/Features.js";
import Footer from "./components/Footer.js";
import Hero from "./components/Hero.js";
import Navbar from "./components/Navbar.js";
import Story from "./components/Story.js";

function App() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden ">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Story />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
