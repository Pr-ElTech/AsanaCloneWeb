import { useState } from "react";
import "./App.css";
import Header from "./Components/Header";
import IntroPage from "./Components/IntroPage";
import CollaborationHAi from "./Components/CollaborationHAi";

function App() {
  const rightL = ["Contact sales", "Log in", "Get stared"];
  const styling = {
    backgroundColor: "white",
    color: "gray",
    borderRadius: "none",
    text: "black",
  };
  return (
    <>
      <main>
        <section className="wrapper">
          <Header rightL={rightL} styling={styling} />
          <IntroPage rightL={rightL} styling={styling} />
          <CollaborationHAi />
        </section>
      </main>
    </>
  );
}

export default App;
