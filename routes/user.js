import express from 'express'
const route = express.Router();
import {createUSer} from '../controllers/userControllers.js'

route.post('/',createUSer);

export default route;