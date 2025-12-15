import express from "express";

import { client } from "@repo/db/client";

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from HTTP Server!");
});

app.post("/signup", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  const user = await client.user.create({
    data: {
      username: username,
      password: password
    }
  });
  res.json({
    message: "User signed up successfully",
    id: user.id
  });
});

app.listen(PORT, () => {
  console.log(`HTTP Server is running on http://localhost:${PORT}`);
});