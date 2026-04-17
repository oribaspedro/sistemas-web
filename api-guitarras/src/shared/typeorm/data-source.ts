import 'reflect-metadata';
import Guitar from "@modules/guitars/typeorm/entities/Guitar";
import path from "path";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "docker",
    database: "apiguitarras",
    synchronize: false,
    logging: true,
    entities: [Guitar],
    migrations: [path.join("src", "shared", "typeorm", "migrations", "*.ts")]
})