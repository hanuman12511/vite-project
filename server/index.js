const express =require('express')
const app  = express()
const PORT= 3002
const routes = require('./Routes/Routes')
app.use(express.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*"); 
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.header("Access-Control-Allow-Credentials", "true"); 
    next();
});


app.use("/",routes);



app.listen(PORT,(error)=>{
     if(!error)
        console.log("Server is Successfully Running, and App is listening on port "+ PORT);
    else
        console.log("Error occurred, server can't start", error);
    
}) 