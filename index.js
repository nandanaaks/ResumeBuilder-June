// 1) Import statements
const jsonServer = require('json-server');

// 2) Create a server instance
const server = jsonServer.create();

// 3) Create default middlewares 
const middlewares = jsonServer.defaults();

// 4) Enable routing (connect to db.json file)
const router = jsonServer.router('db.json');

// 5) Use router and middleware
server.use(router);
server.use(middlewares);

// 6) Define a PORT (use environment variable or default to 3001)
const port = process.env.PORT || 3001;

// 7) Start the server
server.listen(port, () => {
  console.log(` JSON Server is running successfully on http://localhost:${port}`);
   });

