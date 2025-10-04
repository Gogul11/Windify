import express from 'express'
import { windifyPostController } from '../Controller/windifyController.js'

const windifyRoute = express.Router()

windifyRoute.post("/post", windifyPostController)

export default windifyRoute