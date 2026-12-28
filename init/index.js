const mongoose = require('mongoose');
let initData = require("C:/AirBnb project/init/init.js")
let Listing = require("C:/AirBnb project/models/listings.js");
const dburl = "mongodb://127.0.0.1:27017/AirbnbDb" ; 

async function main(){ 
    await mongoose.connect(dburl);
};

main().then(() => {
    console.log("connected to DB");
}).catch((err) =>{
    console.log(err);
});

const initDB = async ()=> {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj ,owner : "6b1e336f5977878a03fa3598"}));
    await Listing.insertMany(initData.data);
    console.log("Data was initialised");
}

initDB();