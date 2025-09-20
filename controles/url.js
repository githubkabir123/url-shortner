const URL = require('../models/index')
const shortid = require('shortid');
const mongoose = require('mongoose')
async function handelCreatNewShortUrl(req,res){
    const url = req.body.url;
    if(!url){
         return res.status(404).render("home",{ noUrlFound : "Have To Enter a Url", results : await URL.find({ uniqueId : req.user._id})})
        }else{
            const shortUrl = shortid.generate()
            const result = await URL.create({
                shortUrl: shortUrl,
                realUrl : req.body.url,
                visteHistory :[],
                uniqueId : req.user._id

            })
            res.status(201).render('home',{shortUrl : shortUrl, results : await URL.find({uniqueId : req.user._id})})
        }
}

async function handelRedirectUser(req, res) {
  try {
    console.log("req");
    const shortUrl = req.params.shortUrl;

    const url = await URL.findOneAndUpdate(
      { shortUrl },
      {
        $push: {
          visteHistory: { timestamp: Date.now() }
        }
      },
      { new: true } // ensures you get the updated doc back
    );

    // console.log("URL from DB:", url);

    if (!url) {
      return res.status(404).send("❌ Short URL not found");
      // or: res.render("index", { noUrlFound: "Short URL not found", results: [] });
    }

    // add protocol if missing
    let redirectUrl = url.realUrl;
    if (!/^https?:\/\//i.test(redirectUrl)) {
      redirectUrl = "http://" + redirectUrl;
    }

    return res.redirect(301, redirectUrl);
  } catch (err) {
    console.error("Redirect error:", err);
    res.status(500).send("Internal server error");
  }
}

async function handelAnaliticsOfUrlClicks(req,res){
    const shortUrl = req.params.shortUrl;
    const data  = await URL.findOne({shortUrl})

    const clicks  = data.visteHistory.length;
    res.json({total_clicks: clicks,history:data["visteHistory"]})
}
async function handelDeletUrl(req,res){
    const shortUrl = req.params.shortUrl;
    const data  = await URL.findOneAndDelete({shortUrl})

    const clicks  = data.visteHistory.length;
    res.json({status: 'Deleted', url: shortUrl })
}

module.exports = { handelCreatNewShortUrl,handelRedirectUser,handelAnaliticsOfUrlClicks,handelDeletUrl}