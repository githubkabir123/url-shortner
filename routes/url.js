const express = require('express')
const router = express.Router();
const {handelCreatNewShortUrl,handelRedirectUser,handelAnaliticsOfUrlClicks,handelDeletUrl} = require('../controles/url')

router.route('/').post(handelCreatNewShortUrl)
router.get('/:shortUrl',handelRedirectUser)
router.delete('/:shortUrl',handelDeletUrl)
router.get('/analitics/:shortUrl',handelAnaliticsOfUrlClicks)
module.exports = router;