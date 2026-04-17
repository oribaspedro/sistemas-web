import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import Guitar from "../typeorm/entities/Guitar";

interface IRequest {
    id: string;
}

export default class DeleteGuitarService {
    public async execute({id}: IRequest): Promise<void> {
        const guitarRepository = AppDataSource.getRepository(Guitar);
        
        const guitar = await guitarRepository.findOneBy({id});

        if(!guitar) {
            throw new AppError('Guitar not found.');
        }
        await guitarRepository.remove(guitar);
    } 
}