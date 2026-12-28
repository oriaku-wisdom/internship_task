const express = require("express");
const logger = require("./middleware/logger");
const app = express();

const PORT = 3001;

const itemRoutes = require("./routes/itemRoutes");

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "CloudVault API is running"
  });
});

app.use("/", itemRoutes);


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong on the server"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
