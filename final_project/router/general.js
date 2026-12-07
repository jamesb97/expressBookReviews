import axios from "axios";
import express from "express";

const public_users = express.Router();

public_users.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const response = await axios.post("http://localhost:8080/register", {
    username,
    password,
  });
  if (response.status !== 200) {
    return res.status(response.status).json({ message: response.data.message });
  }

  return res
    .status(200)
    .json({ message: "User successfully registered. Now you can login" });
});

// Get the book list available in the shop
public_users.get("/", async (req, res) => {
  //Write your code here
  books = JSON.parse(JSON.stringify(books));
  return res.status(200).json(books);
});

// Get book details based on ISBN
public_users.get("/isbn/:isbn", async (req, res) => {
  const { isbn } = req.params;
  const response = await axios.get(`http://localhost:8080/books/${isbn}`);
  if (response.status !== 200) {
    return res.status(response.status).json({ message: response.data.message });
  }
  return res.status(200).json(response.data);
});

// Get book details based on author
public_users.get("/author/:author", async (req, res) => {
  const { author } = req.params;
  const response = await axios.get(
    `http://localhost:8080/books?author=${author}`,
  );
  if (response.status !== 200) {
    return res.status(response.status).json({ message: response.data.message });
  }
  return res.status(200).json(response.data);
});

// Get all books based on title
public_users.get("/title/:title", async (req, res) => {
  const { title } = req.params;
  const response = await axios.get(
    `http://localhost:8080/books?title=${title}`,
  );
  if (response.status !== 200) {
    return res.status(response.status).json({ message: response.data.message });
  }
  return res.status(200).json(response.data);
});

//  Get book review
public_users.get("/review/:isbn", async (req, res) => {
  const { isbn } = req.params;
  const response = await axios.get(
    `http://localhost:8080/books/${isbn}/reviews`,
  );
  if (response.status !== 200) {
    return res.status(response.status).json({ message: response.data.message });
  }
  return res.status(200).json(response.data);
});

export default public_users;
