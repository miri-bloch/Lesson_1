const http = require('http');
const chalk = require('chalk');
// const server = http.createServer((req, res) => {
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('Hello, World! This is a simple HTTP server.\n');
// });

const courses = [{id:1,name:"java",description: 'cp'},{ id:2, name: 'Node.js', description: 'Server Side'}];
const server = http.createServer((req, res) => {
    res.setHeader('Content-Type','application/json');
  
    console.log(chalk.green('המשתמש ביקש את רשימת הקורסים!'));
    console.log(chalk.blue(JSON.stringify(courses)));
  res.end(JSON.stringify(courses));
});
const port = 3001;
server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});


