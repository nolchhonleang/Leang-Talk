import { WebSocketServer } from 'ws';
import { createServer } from 'http';
import express from 'express';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

const distPath = join(__dirname, 'dist');
const hasDist = existsSync(join(distPath, 'index.html'));

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true, service: 'leang-talk' });
});

if (hasDist) {
  app.use(express.static(distPath));
} else {
  app.use(express.static(join(__dirname)));
}

app.get('*', (req, res, next) => {
  if (req.path === '/health') return next();
  const indexPath = hasDist
    ? join(distPath, 'index.html')
    : join(__dirname, 'index.html');
  res.sendFile(indexPath);
});

const rooms = new Map();
const clientInfo = new Map();

function sendToClient(ws, message) {
  if (ws.readyState === 1) {
    ws.send(JSON.stringify(message));
  }
}

function broadcastToRoom(roomId, message, excludeWs = null) {
  const room = rooms.get(roomId);
  if (!room) return;
  room.forEach((client) => {
    if (client !== excludeWs) sendToClient(client, message);
  });
}

wss.on('connection', (ws) => {
  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data);
      if (!message.roomId || !message.type) return;
      if (message.type === 'ping') return;

      if (!rooms.has(message.roomId)) {
        rooms.set(message.roomId, new Set());
      }
      const room = rooms.get(message.roomId);

      if (message.type === 'join') {
        room.add(ws);
        clientInfo.set(ws, {
          roomId: message.roomId,
          userId: message.senderId,
          displayName: message.payload?.displayName || 'Unknown',
          payload: message.payload,
        });

        room.forEach((client) => {
          if (client === ws) return;
          const existing = clientInfo.get(client);
          if (existing?.payload) {
            sendToClient(ws, {
              type: 'join',
              senderId: existing.userId,
              roomId: message.roomId,
              payload: existing.payload,
            });
          }
        });
      }

      room.forEach((client) => {
        if (client === ws) return;
        if (message.targetId) {
          const targetInfo = clientInfo.get(client);
          if (targetInfo?.userId === message.targetId) {
            sendToClient(client, message);
          }
        } else {
          sendToClient(client, message);
        }
      });
    } catch (error) {
      console.error('Error processing signaling message:', error);
    }
  });

  ws.on('close', () => {
    const info = clientInfo.get(ws);
    if (info?.roomId) {
      const room = rooms.get(info.roomId);
      if (room) {
        room.delete(ws);
        broadcastToRoom(info.roomId, {
          type: 'leave',
          senderId: info.userId,
          roomId: info.roomId,
          timestamp: Date.now(),
        });
        if (room.size === 0) rooms.delete(info.roomId);
      }
    }
    clientInfo.delete(ws);
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Leang Talk listening on http://localhost:${PORT}`);
  if (!hasDist) {
    console.warn('No dist/ build found. Run "npm run build" before deploying.');
  }
});
