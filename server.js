const http = require('http');
const { formatUsers, getUsers } = require('./client');

http.createServer(async (req, res) => {
  try {
    res.end(formatUsers(await getUsers()));
  } catch (e) {
    res.writeHead(502);
    res.end(e.message);
  }
}).listen(process.env.PORT || 3002);
