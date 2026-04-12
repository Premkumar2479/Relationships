const mongoose = require("mongoose");
const { Schema } = mongoose;

// connect DB
main()
    .then(() => console.log("connection successful"))
    .catch((err) => console.log(err));

async function main() {
await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}



const olderSchema =  new Schema ({
    item : String,
    price : Number,
});

const orderSchema = new Schema({
    name : String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref:"Order",
        }
    ]
})


const Order = mongoose.model("order",orderSchema)
const Customer = mongoose.model("Customer", customerSchema);

const addCustomer = async () => {
    let cust1 = new Customer({
        name:"Rahul Kumar",
    });

    let order1 = await Order.findOne({item:"Chips"});
};
// const addOrders = async() => {
//     let res = await Order.insertMany([
//         {item : " Somasa", Price:12},
//         {item: "Chips",Price:10},
//         {item: "Chocolate" , price:40},
//     ]);
//     console.log(res);
// }


addOrders();