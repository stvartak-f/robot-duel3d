// Robot Duel: posiela webovú hru a spája dvoch hráčov cez kód miestnosti.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const { WebSocketServer } = require('ws');
const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'));
const packed = zlib.gzipSync(page);
const rooms = new Map();

const server = http.createServer((req, res) => {
  if (req.url.split('?')[0] !== '/') { res.writeHead(404); return res.end(); }
  const gz = /gzip/.test(req.headers['accept-encoding'] || '');
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', ...(gz && { 'Content-Encoding': 'gzip' }) });
  res.end(gz ? packed : page);
});

const newCode = () => {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c;
  do c = Array.from({ length: 4 }, () => abc[Math.floor(Math.random() * abc.length)]).join('');
  while (rooms.has(c));
  return c;
};

new WebSocketServer({ server, maxPayload: 1 << 20 }).on('connection', ws => {
  let code = null;
  ws.on('message', (data, binary) => {
    if (binary) {                       // herné dáta: pošli druhému hráčovi
      const other = (rooms.get(code) || []).find(p => p !== ws);
      if (other && other.readyState === 1) other.send(data);
      return;
    }
    const text = data.toString();
    if (code) return;                   // "ping" počas čakania
    if (text === 'create') {
      code = newCode();
      rooms.set(code, [ws]);
      ws.send('room ' + code);
    } else if (text.startsWith('join ')) {
      const room = rooms.get(text.slice(5));
      if (!room || room.length !== 1) return ws.send('error Miestnosť neexistuje alebo je plná.');
      code = text.slice(5);
      room.push(ws);
      room.forEach(p => p.send('joined'));
    }
  });
  ws.on('close', () => {
    const room = rooms.get(code);
    if (!room) return;
    rooms.delete(code);
    room.filter(p => p !== ws).forEach(p => p.close());
  });
});

server.listen(process.env.PORT || 8080, () => console.log('Robot Duel server beží'));
