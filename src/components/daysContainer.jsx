import { useState } from "react";
import Day from "./day";

const DaysContainer = ({ habit: { namee, str } }) => {
  const [streak, setStreak] = useState(0);
  const name = "My new Habbit name";

  return (
    <>
      <h3>
        {namee} Streak {str}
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
