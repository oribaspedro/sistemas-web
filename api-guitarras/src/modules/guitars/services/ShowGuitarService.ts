import { AppDataSource } from "@shared/typeorm/data-source";
import Guitar from "../typeorm/entities/Guitar";
import AppError from "@shared/errors/AppError";


interface IRequest {
    id: string;
}

export default class ShowGuitarService {

    public async execute({id}: IRequest): Promise<Guitar> {
        const guitarRepository = AppDataSource.getRepository(Guitar);

        const guitar = await guitarRepository.findOneBy({id});

        if(!guitar) {
            throw new AppError('Guitar not found');
        }
        return guitar;
    }
}