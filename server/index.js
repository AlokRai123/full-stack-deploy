import express from 'express';
import cors from 'cors';

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors(
    {
        origin : [
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
        "http://localhost:4000"
        //add production url
    ],
     Credential : true,
    }
));

app.get("/api/message", (req, res) =>{
    res.json({
        message : "Hello from the server!"
    })
})

app.get("/",(req,res)=>{
    res.send("API is running....");
})

app.listen(PORT, "0.0.0.0", () =>{
    console.log(`Server is running on port http://localhost:${PORT}`);
})