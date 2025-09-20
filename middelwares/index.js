const User = require('../models/user')
const {setUUidWithUser,getUserWithUuid} = require('../authenticator/auth')

function cheakLogInOrNot(req,res,next){
        const uuid4v = req.cookies.setionid
        if(!uuid4v){ res.redirect('/user/login')
        }else{
            const user = getUserWithUuid(uuid4v)
            if(!user){res.redirect('/user/login') 
            }else{
                req.user = user;
                next()
            }
        }
    }
function cheakAuth(req,res,next){
    const uuid4v = req.cookies.setionid
    const user = getUserWithUuid(uuid4v)
    req.user = user;
    next()
    }


module.exports = {cheakLogInOrNot,cheakAuth}