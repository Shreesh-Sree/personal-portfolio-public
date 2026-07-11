/* eslint-disable @typescript-eslint/no-require-imports */
const http = require('http');

const req = http.get('http://localhost:3000', (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  res.on('data', (chunk) => {
    console.log(`BODY: ${chunk.toString().slice(0, 100)}...`);
    req.destroy();
  });
});

req.on('error', (e) => {
  console.error(`PROBLEM: ${e.message}`);
});
