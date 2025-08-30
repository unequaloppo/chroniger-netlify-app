import { useEffect, useRef, useState } from "react";
import Buttons from "./Components/Buttons.jsx";
import "./App.css";


function App() {
  const [showImage, setShowImage] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const el = audioRef.current;
    if(!el) return;
    if (showImage) {
      el.play().catch(() => {});
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [showImage]);

  const toggleBackground = () => {
    setShowImage((prev) => !prev);
  };

  return (
    <body
      className="container"
      style={{
        background: showImage
          ? `url("/Screenshot_30-8-2025_105643_cdn.britannica.com.jpeg") no-repeat center center / cover`
          : "black",
      }}
      >
      <Buttons color="red" message="Click" onPress={toggleBackground} />
      <Buttons color="white" message="On" onPress={toggleBackground} />
      <Buttons color="blue" message="Us" onPress={toggleBackground} />

      <audio ref={audioRef} loop preload="auto">
        <source src='fireworks-29629.mp3' />
      </audio>
    </body>
  );
}

export default App;
