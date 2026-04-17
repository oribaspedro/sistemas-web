import AppError from "@shared/errors/AppError";
import Guitar from "../typeorm/entities/Guitar";
import { AppDataSource } from "@shared/typeorm/data-source";


interface IRequest {
    id: string;
    model: string;
    type: string;
    brand: string;
    price: number;
    quantity: number;
}

export default class UpdateGuitarService {
    
    public async execute({id, model, type, brand, price, quantity}: IRequest): Promise<Guitar> {
        const guitarRepository = AppDataSource.getRepository(Guitar);

        const guitar = await guitarRepository.findOneBy({id});

        if(!guitar) {
            throw new AppError('Guitar not found');
        }

        const guitarExists = await guitarRepository.findOne({
            where: {model}
        });

        if(guitarExists && guitarExists.id !== guitar.id) {
            throw new AppError('There already exists this guitar model.');
        }

        guitar.model = model;
        guitar.type = type;
        guitar.brand = brand;
        guitar.price = price;
        guitar.quantity = quantity;

        await guitarRepository.save(guitar);
        return guitar;
    }
}