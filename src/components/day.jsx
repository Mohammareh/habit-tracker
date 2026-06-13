import { useState } from "react";

const Day = ({ setStreak, streak }) => {
  const [className, setClassName] = useState("day");
  const [clicked, setClicked] = useState(false);
  function changeState() {
    if (clicked) {
      setClassName("day");
      setStreak(streak - 1);
    } else {
      setClassName("day-clicked");
      setStreak(streak + 1);
    }
    setClicked(!clicked);
  }

  return (
    <button className={className} onClick={changeState}>
      {/* triggerable bg */}
      <p className="day-of-the-weak">Friday</p>
      <p className="date-like-this">1447/12/25</p>
      <p className="motivational-message">Keep Going!</p>
    </button>
  );
};

export default Day;
