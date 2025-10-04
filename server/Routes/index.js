import express from 'express'
import windifyRoute from './windifyRoute.js'

const router = express.Router()

router.get("/", (req, res) => {
    return res.json({message : "This is the test api"})
})

router.use("/windifyRoute", windifyRoute)


export default router