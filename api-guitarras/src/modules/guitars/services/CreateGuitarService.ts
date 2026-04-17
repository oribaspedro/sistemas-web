import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import Guitar from "../typeorm/entities/Guitar";

interface IRequest {
    model: string;
    type: string;
    brand: string;
    price: number;
    quantity: number;
}

export default class CreateGuitarService {

    public async execute({model, type, brand, price, quantity}: IRequest): Promise<Guitar>{
        const guitarRepository = AppDataSource.getRepository(Guitar);

        const guitarExists = await guitarRepository.findOne({
            where: {model}
        });

        if(guitarExists) {
            throw new AppError("There already exists this guitar model.");
        }
        const guitar = guitarRepository.create({model, type, brand, price, quantity});
        await guitarRepository.save(guitar);
        return guitar;
    }
}