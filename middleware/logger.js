const fs = require("fs");
const path = require("path");

const logger = (req, res, next) => {
    const date = new Date();
    const message = `API with ENDPOINT: ${req.originalUrl} and METHOD: ${req.method} was called at: ${date.toLocaleString()}\n`;


    const logPath = path.join(__dirname, "../logger.txt");
    fs.appendFileSync(logPath, message);

    next();
};

module.exports = logger;
