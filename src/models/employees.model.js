const mongoose = require("mongoose")
const bcrypt = require("bcrypt")


const schema = mongoose.Schema



const userSchema = new schema({
    firstname: {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 12
    },

    lastname: {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 12

    },

    age: {
        required: true,
        type: Number,
        min: 1,
        max: 100
    },

    gender: {
        type: String,
        required: true,
        trim: true

    },

    designation: {
        type: String,
        required: true,
        trim: true

    },

    address: {
        type: String,
        required: true,
        trim: true,

    },

    salary: {
        type: Number,
        required: true,
        min: 5000,
        max: 50000000

    }

},
{
    timestamps: true
}


)




const User  = mongoose.model("User", userSchema)

module.exports  = User