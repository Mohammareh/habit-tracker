import { useState } from "react";
import Day from "./day";

const DaysContainer = ({ name }) => {
  const [streak, setStreak] = useState(0);
  const [buttonBefore, setButtonBefore] = useState(0);

  return (
    <>
      <h3>
        {name} Streak {streak}
      </h3>
      <div className="daysContainer">
        <Day key={1} setStreak={setStreak} streak={streak} />
        <Day key={2} setStreak={setStreak} streak={streak} />
        <Day key={3} setStreak={setStreak} streak={streak} />
        <Day key={4} setStreak={setStreak} streak={streak} />
        <Day key={5} setStreak={setStreak} streak={streak} />
      </div>
    </>
  );
};

export default DaysContainer;
