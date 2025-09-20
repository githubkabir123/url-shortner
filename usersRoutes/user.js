const express = require('express')
const router = express.Router();
const  { handelCreatNewUser,handelUserLogIn} = require('../controles/user')

router.post('/signin', handelCreatNewUser)
router.post('/login', handelUserLogIn)

module.exports = router;