import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div>

      {/* Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-around",
        padding: "15px",
        background: "#222",
        color: "#fff",
        position: "sticky",
        top: 0
      }}>
        <a href="#home" style={{ color: "#fff" }}>Home</a>
        <a href="#about" style={{ color: "#fff" }}>About</a>
        <a href="#skills" style={{ color: "#fff" }}>Skills</a>
        <a href="#projects" style={{ color: "#fff" }}>Projects</a>
        <a href="#contact" style={{ color: "#fff" }}>Contact</a>
      </nav>

      {/* Sections */}
      <section id="home" style={{ minHeight: "100vh" }}>
        <Home />
      </section>

      <section id="about" style={{ minHeight: "100vh" }}>
        <About />
      </section>

      <section id="skills" style={{ minHeight: "100vh" }}>
        <Skills />
      </section>

      <section id="projects" style={{ minHeight: "100vh" }}>
        <Projects />
      </section>

      <section id="contact" style={{ minHeight: "100vh" }}>
        <Contact />
      </section>

    </div>
  );
}

export default App;