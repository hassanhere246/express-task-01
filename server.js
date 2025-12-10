const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const routes = require("./routes/apiRoutes");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch(error => console.log(error));

app.use("/", routes);

console.log("Server file loaded");
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
