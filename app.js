// const http= require("http");
// const server=http.createServer((req, res)=>{
//     res.end("<h1> INT378 page v2</h1>");
// });
// server.listen(3000);

const http= require("http");
const secret= process.env.API_KEY? "Secret loaded": "No secret";
const server= http.createServer((req, res)=>{
    res.end("<h1>INT378 page</h1>"+secret);
})
server.listen(3000);