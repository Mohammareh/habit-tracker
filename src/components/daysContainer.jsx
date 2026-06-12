import { useState } from "react";
import Day from "./day";

const DaysContainer = ({ name, str }) => {
  const [streak, setStreak] = useState(0);

  return (
    <>
      <h3>
        {name} Streak {str}
      </h3>
      <div className="daysContainer">
        <Day />
        <Day />
        <Day />
        <Day />
        <Day />
      </div>
    </>
  );
};

export default DaysContainer;
