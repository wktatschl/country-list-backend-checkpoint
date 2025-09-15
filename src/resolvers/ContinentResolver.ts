import {
    Arg,
    Field,
    ID,
    InputType,
    Mutation,
    Query,
    Resolver,
  } from "type-graphql";
  import { FindManyOptions } from "typeorm";
  import { Continent } from "../entities/Continent";
  
  @InputType()
  class ContinentInput {
    @Field()
    name!: string; // TODO make it required with "!" ?
  }

  @Resolver(Continent)
  export default class ContinentResolver {
    @Query(() => [Continent])
    async getAllContinents() {
      let findOptions: FindManyOptions<Continent> = {
        relations: { countries: true },
      };
      const allContinents = await Continent.find(findOptions);
  
      return allContinents;
    }
  
    @Mutation(() => ID)
    async createContinent(@Arg("data") data: ContinentInput) {
      const continent = Continent.create({ ...data });
      await continent.save();
      return continent.id;
    }
  }