import { useState } from "react";

const Day = () => {
  const [className, setClassName] = useState("day");
  function changeState() {
    setClassName("day-clicked");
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
