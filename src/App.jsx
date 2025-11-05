import "./App.css";
import Background from "./Components/Background/Background.jsx";
import { useEffect, useState } from "react";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Hero from "./Components/Hero/Hero.jsx";

function App() {
  let heroData = [
    { text1: " Dive into ", text2: " What you love " },
    { text1: " Indulge ", text2: " yours passions " },
    { text1: " Give in to ", text2: " yours passions " },
  ];

  useEffect(() => {
    setInterval(() => {
      setHeroCount((count) => {
        return count === 2 ? 0 : count + 1;
      });
    }, 2000);
  }, []);

  const [heroCount, setHeroCount] = useState(2);
  const [playStatus, setPlayStatus] = useState(false);

  return (
    <div>
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Navbar />
      <Hero
        playStatus={playStatus}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        setPlayStatus={setPlayStatus}
        heroData={heroData}
      />
    </div>
  );
}

export default App;
