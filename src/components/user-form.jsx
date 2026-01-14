import { includeUpdatableResource } from "./include-updatable-resource";

export const UserInfoForm = includeUpdatableResource(
  ({ user, onChangeUser, onPostUser, onResetUser }) => {
    const { name, age } = user || {};
    return user ? (
      <>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => onChangeUser({ name: e.target.value })}
        />
        <label>Age:</label>
        <input
          type="number"
          value={age}
          onChange={(e) => onChangeUser({ age: e.target.value })}
        />
        <button onClick={onPostUser}>Post</button>
        <button onClick={onResetUser}>Reset</button>
      </>
    ) : (
      <h3>Loading...</h3>
    );
  },
  "http://localhost:3003/users/3",
  "user"
);
