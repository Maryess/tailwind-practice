import About from "./components/About.js";
import Features from "./components/Features.js";
import Hero from "./components/Hero.js";
import Navbar from "./components/Navbar.js";

function App() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden ">
      <Navbar />
      <Hero />

      <About />
      <Features />
    </main>
  );
}

export default App;
