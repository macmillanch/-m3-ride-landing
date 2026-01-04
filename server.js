const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Explicit APK handler for debugging
app.get('/*.apk', function (req, res) {
    const filePath = path.join(__dirname, req.path);
    console.log('Requesting APK:', filePath);
    res.download(filePath, function (err) {
        if (err) {
            console.error('Error downloading APK:', err);
            res.status(404).send("APK File Not Found on Server");
        }
    });
});

app.get('/*', function (req, res) {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    const fs = require('fs');
    console.log('files in root:', fs.readdirSync(__dirname));
});
