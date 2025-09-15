import { Field, ID, ObjectType } from "type-graphql";
import { BaseEntity, Entity, Column, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { Continent } from "./Continent";

@ObjectType()
@Entity()
export class Country extends BaseEntity {

    @Field(() => ID)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    code!: string;

    @Field()
    @Column()
    name!: string;

    @Field()
    @Column()
    emoji!: string;

    @ManyToOne(() => Continent, (continent) => continent.countries, { eager: true })
    @Field(() => Continent, { nullable: true })
    continent?: Continent;

}