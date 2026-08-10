import  express from "express";
import sum  from "./sum.js";

const app = express();
const PORT = 3000;

app.get("/home", (req, res) => {
    res.json({
        msg:"Har Har Mahadeva"
    })
});

app.get('/getSum/:a/:b', async(req, res) => {
    const {a, b} = req.params;

    res.json({
        ans: sum(parseInt(a),parseInt(b))
    })
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});