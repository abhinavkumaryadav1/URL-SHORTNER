const express = require("express")
const {conncetToMongoDB} = require("./connect")
const app = express()
const urlRoutes = require("./routes/url")
const router = require("./routes/url")
const URL = require("./models/url")

const PORT = 8001

conncetToMongoDB("mongodb://127.0.0.1:27017/short-url")
.then(()=> console.log("mongodb connected at 127.0.0.1:27017 "))

app.use(express.json())
app.use('/url',urlRoutes)
app.get('/:shortId',async (req,res)=>{
    const shortId = req.params.shortId
    const entry = await  URL.findOneAndUpdate({
        shortId
},
{
    $push:{
        visitHistory:{timestamp:Date.now()}
    }
})

res.redirect(entry.redirectURL)

})


app.listen(PORT,()=>console.log("server is listening on port " , PORT)
)