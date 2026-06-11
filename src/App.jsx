import { useEffect, useState } from "react";
import Day from "./components/day";
import DaysContainer from "./components/daysContainer";
import NewHabbitForm from "./components/AddNewHabbitForm";

function App() {
  const [daysContainers, setDaysContainer] = useState([]);
  const [count, setCount] = useState(0);
  const [nextId, setNextId] = useState(1);
  const habity = { namee: "hi", str: 5 };

  const addDayContainer = () => {
    const newDayContainer = {
      id: nextId,
      component: <DaysContainer habit={habity} key={nextId} />,
    };
    setDaysContainer([...daysContainers, newDayContainer]);
    setNextId(nextId + 1);
  };

  return (
    <>
      <header>Habit Tracker</header>
      <main className="main-div">
        {daysContainers.map((container) => container.component)}
        <button className="add-habbit" onClick={addDayContainer}>
          Add new Habbit
        </button>
        <NewHabbitForm></NewHabbitForm>
      </main>
    </>
  );
}

export default App;
