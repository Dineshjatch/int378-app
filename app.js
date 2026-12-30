const http= require("http");
const server=http.createServer((req, res)=>{
    res.end("<h1> INT 378 page</h1>");
});
server.listen(3000);