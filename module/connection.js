const mongoose = require('mongoose');
mongoose.connect("mongodb+srv://pradeeprajec23_db_user:9025679229@cluster0.obfpahv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0").then(()=>{
    console.log("mongodb connected....");
}).catch((error)=>{
    console.log({message : "mongodb not connected...." , error});
})

  