const isValidObject = (obj) => {
  return obj !== null && typeof obj === "object" && !Array.isArray(obj);
};

export const RecursiveComponent = ({ data }) => {
  if (!isValidObject(data)) {
    return <li>{data}</li>;
  }

  const pairs = Object.entries(data);
  return (
    <ul>
      {pairs.map(([key, value]) => (
        <RecursiveComponent key={key} data={value} />
      ))}
    </ul>
  );
};
