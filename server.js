import  express from "express";

const app = express();
const PORT = 3000;

app.get("/home", (req, res) => {
    res.json({
        msg:"Har Har Mahadeva"
    })
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});