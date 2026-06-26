const express = require("express");
const cheerio = require("cheerio");

const app = express();

app.use(express.json({ limit: "10mb" }));

app.post("/extract-media-uuids", (req, res) => {
    const html = req.body.html;

    if (!html) {
        return res.status(400).json({
            error: "html field is required"
        });
    }

    const $ = cheerio.load(html, {
        xmlMode: true
    });

    const mediaUuids = new Set();

    $("drupal-media").each((_, element) => {
        const uuid = $(element).attr("data-entity-uuid");

        if (uuid) {
            mediaUuids.add(uuid);
        }
    });

    res.json({
        mediaUuids: [...mediaUuids]
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});