import Guitar from "../typeorm/entities/Guitar";
import { AppDataSource } from "@shared/typeorm/data-source";

export default class ListGuitarService {

    public async execute(): Promise<Guitar[]> {
        const guitarRepository = AppDataSource.getRepository(Guitar);
        return guitarRepository.find();
    }
}