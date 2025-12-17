import express, { Request, Response } from 'express';
import { pool } from '../../config/db';
import { userControllers } from './user.controller';


const router = express.Router()

router.post("/", userControllers.CreateUser)

router.get("/", userControllers.getUser)
router.get("/:id", userControllers.getSingleuser)
router.put("/:id", userControllers.putUser );
router.delete("/:id", userControllers.deleteuser);




export const userRoutes = router;