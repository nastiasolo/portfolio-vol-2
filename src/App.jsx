import Hero from "./sections/Hero";
import Navbar from "./components/Navbar";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contacts from "./sections/Contacts";
import Loader from "./components/Loader";
import { ThemeProvider } from "./context/ThemeProvider";
import { SoundProvider } from "./context/SoundProvider";

import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <SoundProvider>
        <Loader />
        <div>
          <Navbar />
          <Hero />
          <Projects />
          <Skills />
          <Contacts />
        </div>
      </SoundProvider>
    </ThemeProvider>
  );
}

export default App;
