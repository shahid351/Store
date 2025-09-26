const express = require("express")
const DefaultData = require("./default")
const connectDB = require("./database/db")
connectDB()
const app = express();

app.use(express.json());
DefaultData()
const PORT = 8000
app.listen(PORT, () => {
    console.log(`Server is running http://localhost//:${PORT}`)
})