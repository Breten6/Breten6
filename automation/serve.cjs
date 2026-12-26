// Use the same static middleware as react-scripts, including byte-range requests for media.
const express = require('express');
const path = require('node:path');
const app = express();
const build = path.resolve('build');
app.use('/Breten6', express.static(build));
app.get('/Breten6/*', (req, res) => res.status(404).sendFile(path.join(build, '404.html')));
app.listen(Number(process.argv[2]), '127.0.0.1');
