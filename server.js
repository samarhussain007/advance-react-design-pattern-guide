const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let currentUser = {
  name: "John",
  age: 30,
  email: "john@example.com",
  address: "123 Main St, Anytown, USA",
  city: "Anytown",
  state: "CA",
  zip: "12345",
  country: "USA",
};

let users = [
  {
    id: 1,
    name: "John",
    age: 30,
    email: "john@example.com",
    address: "123 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
  {
    id: 2,
    name: "Jane",
    age: 25,
    email: "jane@example.com",
    address: "456 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
  {
    id: 3,
    name: "Jim",
    age: 35,
    email: "jim@example.com",
    address: "789 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
  {
    id: 4,
    name: "Jill",
    age: 40,
    email: "jill@example.com",
    address: "101 Main St, Anytown, USA",
    city: "Anytown",
    state: "CA",
    zip: "12345",
    country: "USA",
  },
];

let books = [
  {
    id: 1,
    name: "Book 1",
    pages: 100,
    title: "Book 1 Title",
    price: 100,
  },
  {
    id: 2,
    name: "Book 2",
    pages: 200,
    title: "Book 2 Title",
    price: 200,
  },
  {
    id: 3,
    name: "Book 3",
    pages: 300,
    title: "Book 3 Title",
    price: 300,
  },
];

app.get("/current-user", (req, res) => {
  res.json(currentUser);
});

app.get("/users/:userId", (req, res) => {
  const { userId } = req.params;
  const userIdNum = parseInt(userId);

  const foundUser = users.find((user) => user.id === userIdNum);

  if (!foundUser) {
    console.log("User not found for id:", userIdNum);
    return res.status(404).json({ error: "User not found" });
  }

  res.json(foundUser);
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users/:id", (req, res) => {
  const { id } = req.params;
  const idNum = parseInt(id);
  const { user: editedUser } = req.body;

  // Ensure the edited user has the correct id
  const updatedUser = { ...editedUser, id: idNum };

  users = users.map((user) => (user.id === idNum ? updatedUser : user));
  res.json(updatedUser);
});

app.get("/books/:bookId", (req, res) => {
  const { bookId } = req.params;
  const bookIdNum = parseInt(bookId);
  const foundBook = books.find((book) => book.id === bookIdNum);
  res.json(foundBook);
});

app.listen(3003, () => {
  console.log("Server is running on port 3001");
});
