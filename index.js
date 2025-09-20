const express = require("express");
const app = express();
const path = require('path')
const cookieParser = require('cookie-parser');
const mongoDB = 'mongodb://127.0.0.1:27017/short-url';
const {cheakLogInOrNot,cheakAuth} = require('./middelwares/index')
const {conectToMongoDb} = require('./conection')
const urlRouter = require('./routes/url')
const staticRouter = require('./staticRoutes/staticRoute')
const userRouter = require('./usersRoutes/user')


conectToMongoDb(mongoDB)
.then(()=>{
    console.log("Mongodb Conected")
})
.catch((err)=>{
    console.log("mongose has error on : " + err)
})

app.set('views', path.join('views'))
app.set("view engine", 'ejs')
app.use(cookieParser())
app.use( express.urlencoded({extended: false}))
app.use('/api',cheakLogInOrNot, urlRouter )
app.use('/', cheakAuth, staticRouter)
app.use('/user', userRouter)

app.listen(1000,()=>{ console.log("App conected Success")})
