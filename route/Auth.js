const express = require('express');
const authRouter = express();
authRouter.use(express.json());
const Expence = require('../module/schema');

authRouter.post("/data",async (req,res)=>{
    try {
        const {title,amount} = req.body;
        const newExpence = new Expence({title,amount});
        await newExpence.save();
        res.json({message : "Expence Added SucessFully !",newExpence});
    } catch (error) {
        res.json({message : "error in fetching",error})
    }
})
authRouter.get("/get",async (req,res)=>{
    try {
        const data = await Expence.find()
        res.json(data)
    } catch (error) {
        res.send(error)
    }
})
// authRouter.delete("/delete",async (req,res)=>{
//    try {
//      const { userid } = req.body
//     await Expence.findByIdAndDelete(userid)
//     res.json({message : "expense deleted sucessfuly !"})
//    } catch (error) {
//     res.send(error)
//    }
    
// })
// or
authRouter.delete("/delete/:userid",async (req,res)=>{
   try {
     const { userid } = req.params
    await Expence.findByIdAndDelete(userid)
    res.json({message : "expense deleted sucessfuly !"})
   } catch (error) {
    res.send(error)
   }
    
})

module.exports = authRouter