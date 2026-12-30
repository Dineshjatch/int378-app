require("./app.js");

async function test() {
    const res= await fetch("http://localhost:3000");
    const text= await res.text();
    const ok= text.includes("INT378");
    console.log(ok? "test passed": "test failed");
    process.exit(ok? 0: 1);
}

test();