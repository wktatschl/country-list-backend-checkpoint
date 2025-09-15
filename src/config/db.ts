import { DataSource } from "typeorm";
import { Country } from "../entities/Country";
import { Continent } from "../entities/Continent";

export const dataSource = new DataSource({
    type: "sqlite",
    database: "countries_list.sqlite",
    entities: [Country, Continent],
    logging: ["query", "error"],
    synchronize: true
});
