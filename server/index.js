import express from 'express'
import router from './Routes/index.js'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors())
app.use("/api", router)

app.listen(5000, () => {
    console.log("Server is running on port 5000")
})