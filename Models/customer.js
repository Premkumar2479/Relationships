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

const olderSchema =  new Schema ({
    item : String,
    price : Int16Array,
});

const Order = mongoose.model("order",orderSchema)

const addOrders = async() => {
    let res = await Order.insertMany([
        {item : " Somasa", Price:12},
        {item: "Chips",Price:10},
        {item: "Chocolate" , price:40},
    ]);
    console.log(res);
}


addOrders();