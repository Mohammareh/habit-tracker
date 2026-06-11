import { useState } from "react";

const NewHabbitForm = () => {
  const [info, setInfo] = useState("");

  function getInfo(e) {
    setInfo(e.target.value);
  }

  return (
    <form onSubmit={getInfo}>
      <input type="text" />
      <button>Save</button>
    </form>
  );
};

export default NewHabbitForm;
