const mongoose = require("mongoose");

main()
    .then(() => console.log("connection successul"))
    .catch((err) => console.log(err));

async function main(){
    await mongoose.connect("mongodb://172.0.0.1:27017/relationDemo");
}