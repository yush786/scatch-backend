const express = require("express");
const app = express();

const cookieParser = require("cookie-parser");
const path = require("path");

const db = require("./config/mongoose-connection");

const ownerModel = require("./models/owner-model");
const userModel = require("./models/user-model");
const productModel = require("./models/product-model");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.use("/owners", require("./routes/owner-routes"));
app.use("/users", require("./routes/user-routes"));
app.use("/products", require("./routes/product-routes"));

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
