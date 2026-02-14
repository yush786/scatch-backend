const moongose = require("mongoose");

moongose.connect("mongodb://127.0.0.1:27017/scatch")
    .then(function () {
        console.log("Connected to MongoDB");
    })
.catch(function (err) {
    console.log("Error connecting to MongoDB", err);
})

module.exports = moongose.connection;