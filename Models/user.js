const mongoose = require("mongoose");
const { Schema } = mongoose;

// connect DB
main()
    .then(() => console.log("connection successful"))
    .catch((err) => console.log(err));

async function main() {
await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

// schema
const userSchema = new Schema({
    username: String,
    addresses: [
        {
            _id : false,
            location: String,
            city: String,
        },
    ],
});

// model
const User = mongoose.model("User", userSchema);

// insert data
const addUsers = async () => {
    let user1 = new User({
        username: "sherlockholmes",
        addresses: [
            {
                location: "221B Baker Street",
                city: "London",
            },
        ],
    });

    user1.addresses.push({
        location: "P32 WallStreet",
        city: "London",
    });

    let result = await user1.save();
    console.log(result);
};

addUsers();