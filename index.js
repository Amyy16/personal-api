const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

//root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API is running",
  });
});

//health endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    message: "healthy",
  });
});

//me endpoint
app.get("/me", (req, res) => {
  res.status(200).json({
    name: "Amarachi Nwabueze",
    email: "nwabueze2amarachi@gmail.com",
    github: "https://github.com/Amyy16",
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
