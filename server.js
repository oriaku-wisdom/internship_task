const express = require("express");
const logger = require("./middleware/logger")
const app = express();

const PORT = 3001;

const itemRoutes = require("./routes/itemRoutes");

app.use(express.json());




app.get("/", (req, res) => {
  res.status(200).json({
    message: "CloudVault API is running"
  });
});
app.use(logger)

app.use("/", itemRoutes);



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});