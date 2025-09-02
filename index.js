const express = require('express');
const app = express();
const  port = 5050;
app.use(express.json());
require("./module/connection");
const Expence = require("./module/schema");
const authRouter = require('./route/Auth')
const cors = require('cors')
app.use(cors())
app.use("/expence",authRouter)


app.listen(port,()=>{
    console.log(`server is listening to http://localhost:${port}`)
})