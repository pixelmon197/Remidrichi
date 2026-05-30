import { request } from "express";
import User from "../models/User.js";

export const createUSer= (req, res) => {
    try{
        const {name} = req.body;
        const user = User.create(name);
        res.status(201).json({
            menssage: 'Usuario Creado',
            data: user
        });
    } catch(error){
        res.status(500).json({
            menssage: error.menssage
        });
    }
}
