import { NextFunction, Request, Response } from "express";
import ListGuitarService from "../services/ListGuitarService";
import ShowGuitarService from "../services/ShowGuitarService";
import CreateGuitarService from "../services/CreateGuitarService";
import DeleteGuitarService from "../services/DeleteGuitarService";
import UpdateGuitarService from "../services/UpdateGuitarService";


export default class GuitarController {
    public async list(request: Request, response: Response, next: NextFunction): Promise<Response | void> {
        try {
            const listGuitars = new ListGuitarService();
            const guitars = await listGuitars.execute();
            return response.status(200).json(guitars);
        } catch(err) {
            next(err);
        }
    }

    public async show(request: Request, response: Response, next: NextFunction): Promise<Response | void> {
        try {
            const id = request.params.id as string;
            const showGuitar = new ShowGuitarService();
            const guitar = await showGuitar.execute({id});
            return response.status(200).json(guitar);
        } catch(err) {
            next(err);
        }
    }

    public async create(request: Request, response: Response, next: NextFunction): Promise<Response | void> {
        try {
            const {model, type, brand, price, quantity} = request.body;
            const createGuitar = new CreateGuitarService();
            const guitar = await createGuitar.execute({model, type, brand, price, quantity});
            return response.status(200).json(guitar);
        } catch(err) {
            next(err);
        }
    }

    public async update(request: Request, response: Response, next: NextFunction): Promise <Response | void> {
        try {
            const id = request.params.id as string;
            const {model, type, brand, price, quantity} = request.body;
            const updateGuitar = new UpdateGuitarService();
            const guitar = await updateGuitar.execute({id, model, type, brand, price, quantity});
            return response.status(200).json(guitar);
        } catch(err) {
            next(err);
        }
    }

    public async delete(request: Request, response: Response, next: NextFunction): Promise<Response | void> {
        try {
            const id = request.params.id as string;
            const deleteGuitar = new DeleteGuitarService();
            await deleteGuitar.execute({id});
            return response.status(204).send();
        } catch(err) {
            next(err);
        }
    }
}