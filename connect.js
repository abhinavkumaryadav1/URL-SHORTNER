const mongoose = require("mongoose")

async function conncetToMongoDB(url)    {  

    return mongoose.connect(url)
}

module.exports = {conncetToMongoDB}