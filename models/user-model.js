const mongoose = require('mongoose');

const useSchema = mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: String,
    password: String,
    cart: {
        type: Array,
        default: []
    },
    isadmin: Boolean,
    orders: {
        type: Array,
        default: []
    },
    contact: Number,
    picture: String,
});

module.exports = mongoose.model("user", useSchema);