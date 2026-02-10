const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, 'logs');

if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

const logFile = path.join(logDir, 'app.log');

console.log(`Logging to ${logFile}`);

let count = 0;

setInterval(() => {
    count++;
    const logEntry = {
        timestamp: new Date().toISOString(),
        level: 'INFO',
        message: `Log entry #${count} from Node.js app`,
        service: 'test-service',
        random_value: Math.random()
    };

    if (Math.random() > 0.8) {
        logEntry.level = 'ERROR';
        logEntry.message = `Something went wrong! Error #${count}`;
    }

    const logString = JSON.stringify(logEntry) + '\n';

    fs.appendFile(logFile, logString, (err) => {
        if (err) {
            console.error('Error writing to log file:', err);
        } else {
            console.log(`Logged: ${logEntry.message}`);
        }
    });

}, 5000);
