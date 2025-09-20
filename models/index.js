const mongoose = require('mongoose')

const urlShema = new mongoose.Schema({
    shortUrl:{
        	type : String,
            required : true,
            unique : true
    },
    realUrl:{
        type : String,
        required : true
    },
    visteHistory:[{ timestamp :{ type : Number}  }],
    uniqueId: {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'user'
    }
},{timestamps : true})

const URL = mongoose.model('url', urlShema)

module.exports = URL;