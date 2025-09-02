const {default : mongoose , model} = require('mongoose')

const expenceSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    amount : {
        type : Number,
        required : true
    }
})

const Expence = mongoose.model("Expence",expenceSchema);
module.exports = Expence;