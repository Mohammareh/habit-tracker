import { useEffect, useState } from "react";
import Day from "./components/day";
import DaysContainer from "./components/daysContainer";

function App() {
  const [daysContainers, setDaysContainer] = useState([]);
  const [count, setCount] = useState(0);
  const [nextId, setNextId] = useState(1);
  const [info, setInfo] = useState("");

  function getInfo(event) {
    setInfo(event.target.value);
  }

  const addDayContainer = () => {
    const newDayContainer = {
      id: nextId,
      component: <DaysContainer name={info} str={67} key={nextId} />,
    };
    setDaysContainer([...daysContainers, newDayContainer]);
    setNextId(nextId + 1);

    setInfo("");
  };

  return (
    <>
      <header>Habit Tracker</header>
      <main className="main-div">
        {daysContainers.map((container) => container.component)}
        <div>
          <input
            placeholder="Habit name"
            value={info}
            type="text"
            onChange={getInfo}
          />
          <button className="add-habbit" onClick={addDayContainer}>
            Create
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
