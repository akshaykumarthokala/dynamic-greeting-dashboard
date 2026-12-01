
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // Store current date and time
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update clock every second
  useEffect(() => {

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  // Get current hour
  const hours = currentTime.getHours();

  // Greeting variables
  let greeting;
  let emoji;
  let description;
  let theme;

  // Check current time using if-else
  if (hours >= 5 && hours < 12) {

    greeting = "Good Morning";
    emoji = "🌅";
    description = "A fresh start brings new opportunities.";
    theme = "morning";

  } else if (hours >= 12 && hours < 17) {

    greeting = "Good Afternoon";
    emoji = "☀️";
    description = "Make the most of your beautiful day.";
    theme = "afternoon";

  } else {

    greeting = "Good Evening";
    emoji = "🌙";
    description = "Relax, recharge and enjoy your evening.";
    theme = "evening";

  }

  // Format current time
  const time = currentTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });

  // Format current date
  const date = currentTime.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (

    <div className={`dashboard ${theme}`}>

      <div className="dashboard-card">

        {/* Header */}
        <div className="top-section">

          <h2>MY DASHBOARD</h2>

          <span className="live-status">
            <span className="live-dot"></span>
            LIVE
          </span>

        </div>

        {/* Greeting */}
        <div className="greeting-section">

          <div className="emoji">
            {emoji}
          </div>

          <h1 style={{ color: "var(--heading-color)" }}>
            {greeting}!
          </h1>

          <p>{description}</p>

        </div>

        {/* Clock and Date */}
        <div className="clock-section">

          <h2>{time}</h2>

          <p>{date}</p>

        </div>

        {/* Information Cards */}
        <div className="bottom-section">

          <div className="info-box">
            <span>🌍</span>
            <p>Have a wonderful day!</p>
          </div>

          <div className="info-box">
            <span>✨</span>
            <p>Stay positive and productive.</p>
          </div>

        </div>

        {/* Footer */}
        <footer>
          Dynamic Greeting Dashboard | Built with React
        </footer>

      </div>

    </div>

  );
}

export default App;
