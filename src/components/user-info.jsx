import axios from "axios";
import { useDataSource } from "./data-source.hook";
import { useCallback } from "react";

const fetchUserFromServer = async (userId) => {
  const response = await axios.get(`http://localhost:3003/users/${userId}`);
  return response.data;
};

export const UserInfo = ({ userId }) => {
  const fetchUser = useCallback(() => fetchUserFromServer(userId), [userId]);
  const user = useDataSource(fetchUser);
  const { name, age, email, address, city, state, zip, country } = user || {};
  return (
    <>
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
      <p>Address: {address}</p>
      <p>City: {city}</p>
      <p>State: {state}</p>
      <p>Zip: {zip}</p>
      <p>Country: {country}</p>
    </>
  );
};
