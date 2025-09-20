const User = require('../models/user');
const { v4: uuidv4 } = require('uuid');
const {setUUidWithUser,getUserWithUuid} = require('../authenticator/auth')
async function handelCreatNewUser(req,res){
    const {name,email,password}= req.body;
    const user = await User.create({
        name : name,
        email : email,
        password : password
    })
    res.redirect('/')
    // res.render('signin', {massage:"Creat New User Success"})
}
async function handelUserLogIn(req,res){
    const uuid4v = uuidv4();
    const {email,password}= req.body;
    const user = await User.findOne({email,password})
    if(!user){ return res.render('login',{massage:"Incorrect Password Or Email"})}
    setUUidWithUser(uuid4v,user)
    res.cookie('setionid', uuid4v)
    res.redirect('/')
}

module.exports = {handelCreatNewUser,handelUserLogIn}