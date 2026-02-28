import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./section/Hero";
import Servicio from "./section/Servicio";
import Flota from "./section/Flota";

const App = () => {
  return (
    <div className="App">
      <Header />

      <div>
        <section id="hero">
          <Hero />
        </section>
        <section id="servicio">
          <Servicio />
        </section>
        <section id="flota">
          <Flota />
        </section>
        
      </div>
      <Footer />
    </div>
  );
};

export default App;
