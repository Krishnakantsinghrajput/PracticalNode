// const req1=app.get("/url",(res,req)=>{
    
// })

// module.exports =req1;

const express = require("express");
const router = express.Router();
const shortid = require("shortid");
const URL = require("../models/url");

/ 
router.post("/shortUrl", async (req, res) => {
  try {
    const body = req.body;

    if (!body.url) {
      return res.status(400).json({ error: "URL is required" });
    }

    const shortId = shortid.generate();

    await URL.create({
      shortId: shortId,
      redirectURL: body.url,
      visitHistory: [],
    });

    return res.json({
      shortUrl: `http://localhost:8000/${shortId}`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

 
router.get("/:shortId", async (req, res) => {
  try {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
      { shortId },
      {
        $push: {
          visitHistory: {
            timestamp: Date.now(),
          },
        },
      }
    );

    if (!entry) {
      return res.status(404).send("URL not found");
    }

    res.redirect(entry.redirectURL);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

 
router.patch("/:shortId", async (req, res) => {
  try {
    const shortId = req.params.shortId;
    const { url, count } = req.body;

    let updateData = {};

    if (url) {
      updateData.redirectURL = url;
    }

    if (count) {
      updateData.visitHistory = Array(count).fill({
        timestamp: Date.now(),
      });
    }

    const updated = await URL.findOneAndUpdate(
      { shortId },
      updateData,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "URL not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;