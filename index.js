import express from 'express';
import { createServer } from 'http';
import { createBareServer } from '@tomphttp/bare-server-node';

const app = express();
const bare = createBareServer('/bare/');
const server = createServer();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send('Backend proxy engine active.');
});

server.on('request', (req, res) => {
    if (bare.shouldRoute(req)) {
        bare.route(req, res);
    } else {
        app(req, res);
    }
});

server.on('upgrade', (req, socket, head) => {
    if (bare.shouldRoute(req)) {
        bare.routeUpgrade(req, socket, head);
    } else {
        socket.end();
    }
});

server.listen(PORT, () => console.log(`Routing server live on port ${PORT}`));
