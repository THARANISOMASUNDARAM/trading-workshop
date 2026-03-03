import React, { useRef } from "react";
import Hero from "./components/Hero";
import Attendees from "./components/Attendees";
import Concept from "./components/Concept";
import Bonus from "./components/Bonus";
import Registration from "./components/Registration";
import FAQ from "./components/FAQ";

function App() {
  const registerRef = useRef(null);
  const bonusRef = useRef(null); 
  // Ref for Bonus section

  // Scroll to Registration Form
  const scrollToRegister = () => {
    registerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll to Bonus Section
  const scrollToBonus = () => {
    bonusRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-slate-950 text-white">
      {/* Pass both scroll functions as props */}
      <Hero onRegisterClick={scrollToRegister} scrollToBonus={scrollToBonus} />

      <Attendees />
      <Concept  onRegisterClick={scrollToRegister}/>

      {/* Bonus Section with ref */}
      <div ref={bonusRef}>
        <Bonus />
      </div>

      {/* Registration Form */}
      <Registration ref={registerRef} />

      <FAQ />
    </div>
  );
}

export default App;