const express = require("express");
const router = express.Router()
const URL = require('../models/index')

router.get('/',async (req,res)=>{
    if(!req.user){ res.redirect('/user/login')}else{
    const data  = await URL.find({ uniqueId : req.user._id})
    res.render('home',{results: data})
    }
    })

router.get('/urls', async (req,res)=>{
    const data  = await URL.find({})
    res.render('allurls',{results: data})})
    
router.get('/user/signin', (req,res)=>{
    res.render('signin')
})
router.get('/user/login', (req,res)=>{
    res.render('login')
})

module.exports = router;