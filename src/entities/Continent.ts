import { Field, ID, ObjectType } from "type-graphql";
import { BaseEntity, Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { Country } from "./Country";

@ObjectType()
@Entity()
export class Continent extends BaseEntity {

    @Field(() => ID)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    name: string;

    @OneToMany(() => Country, country => country.continent)
    @Field(() => [Country])
    countries: Country[];

}