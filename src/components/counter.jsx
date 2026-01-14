import { useState, useEffect } from "react";
import { emitter } from "../App";

const Counter = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const onIncrement = () => {
      setCount(count + 1);
    };
    const onDecrement = () => {
      setCount(count - 1);
    };
    emitter.on("increment", onIncrement);
    emitter.on("decrement", onDecrement);

    return () => {
      emitter.off("increment", onIncrement);
      emitter.off("decrement", onDecrement);
    };
  }, [count]);
  return (
    <div>
      <h1>#: {count}</h1>
    </div>
  );
};

export default Counter;
