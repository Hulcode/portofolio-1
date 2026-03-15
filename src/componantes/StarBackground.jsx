import { useState, useEffect } from "react";
export default function StarBackground() {
  //id size opacity x y duration
  function random(from, to) {
    return Math.random() * (to - from) + from;
  }
  const [stars, setStars] = useState([]);
  const [meteors, setMeteor] = useState([]);
  function generatStars() {
    let res = [];
    const numOfStars = Math.floor(
      (window.innerWidth * window.innerHeight) / 9500,
    );
    for (let i = 0; i < numOfStars; i++) {
      res.push({
        id: i,
        size: random(1, 4),
        opacity: random(0.5, 1),
        x: random(1, 100),
        y: random(1, 100),
        duration: random(2, 6),
      });
    }
    return res;
  }

  function generatMeteors() {
    let res = [];
    const numOfMeteor = 4;
    for (let i = 0; i < numOfMeteor; i++) {
      res.push({
        id: i,
        size: random(2, 3),
        delay: 0,
        x: random(1, 100),
        y: random(1, 20),
        duration: random(3, 6),
      });
    }
    return res;
  }

  useEffect(() => {
    setStars(generatStars());
    setMeteor(generatMeteors());

    function HandleResize() {
      setStars(generatStars());
    }
    window.addEventListener("resize", HandleResize);
    return () => window.removeEventListener("resize", HandleResize);
  }, []);

  return (
    <div className="fixed z-0 pointer-events-none overflow-hidden  inset-0">
      {stars.map((star) => {
        return (
          <div
            className="star animate-pulse-subtle"
            key={star.id}
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              top: `${star.y}%`,
              left: `${star.x}%`,
              animationDuration: `${star.duration}s`,
            }}
          />
        );
      })}
      {meteors.map((meteor) => {
        return (
          <div
            className="meteor animate-meteor"
            key={meteor.id}
            style={{
              width: `${meteor.size * 50}px`,
              height: `${meteor.size}px`,
              animationDelay: `${meteor.delay}s`,
              top: `${meteor.y}%`,
              left: `${meteor.x}%`,
              animationDuration: `${meteor.duration}s`,
            }}
          />
        );
      })}
    </div>
  );
}
