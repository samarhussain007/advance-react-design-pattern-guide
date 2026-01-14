import { emitter } from "../App";
const Buttons = () => {
  const onIncrementCounter = () => {
    console.log("Incrementing counter");
    emitter.emit("increment");
  };

  const onDecrementCounter = () => {
    console.log("Decrementing counter");
    emitter.emit("decrement");
  };

  return (
    <div>
      <button onClick={onIncrementCounter}>Increment</button>
      <button onClick={onDecrementCounter}>Decrement</button>
    </div>
  );
};

export default Buttons;
