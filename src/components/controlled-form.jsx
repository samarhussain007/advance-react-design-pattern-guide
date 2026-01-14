import { useState, useEffect } from "react";

export const ControlledForm = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (name.length < 1) {
      setError("Name is required");
    } else {
      setError(null);
    }
    if (age < 0) {
      setError("Age must be greater than 0");
    } else {
      setError(null);
    }
  }, [name, age]);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(name, age);
  };
  return (
    <form onSubmit={submitHandler}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input type="submit" value="Submit" />
    </form>
  );
};
