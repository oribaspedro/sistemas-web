import { Router } from "express";
import GuitarController from "../controllers/GuitarController";
import { celebrate, Joi, Segments } from "celebrate";

const guitarRouter = Router();
const guitarController = new GuitarController();

guitarRouter.get('/', async (req, res, next)=>{
    try {
        await guitarController.list(req, res, next);
    } catch(err) {
        next(err);
    }
});

guitarRouter.get('/:id', celebrate({ [Segments.PARAMS]: { id: Joi.string().uuid().required() } }),
    async (req, res, next)=>{
    try {
        await guitarController.show(req, res, next);
    } catch(err) {
        next(err);
    }
});

guitarRouter.post('/',
    celebrate({[Segments.BODY]:{
        model: Joi.string().required(),
        type: Joi.string().required(),
        brand: Joi.string().required(),
        price: Joi.number().precision(2).min(0).required(),
        quantity: Joi.number().min(0).required()
    }}),
    async (req, res, next)=>{
    try {
        await guitarController.create(req, res, next);
    } catch(err) {
        next(err);
    }
});

guitarRouter.put('/:id',
    celebrate({ [Segments.PARAMS]: { id: Joi.string().uuid().required() } }),
    celebrate({[Segments.BODY]:{
        model: Joi.string().required(),
        type: Joi.string().required(),
        brand: Joi.string().required(),
        price: Joi.number().precision(2).min(0).required(),
        quantity: Joi.number().min(0).required()
    }}),
    async (req, res, next)=>{
    try {
        await guitarController.update(req, res, next);
    } catch(err) {
        next(err);
    }
});

guitarRouter.delete('/:id',
    celebrate({ [Segments.PARAMS]: { id: Joi.string().uuid().required() } }),
    async (req, res, next)=>{
    try {
        await guitarController.delete(req, res, next);
    } catch(err) {
        next(err);
    }
});

export default guitarRouter;