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
  import { Country } from "../entities/Country";
  import { Continent } from "../entities/Continent";
  
  @InputType()
  class CountryInput {
    @Field()
    code!: string;

    @Field()
    name!: string;

    @Field()
    emoji!: string;

    @Field(() => ID)
    continent: Continent;
  }
  
  @Resolver(Country)
  export default class CountryResolver {

    @Query(() => [Country])
    async getAllCountries() {

        let findOptions: FindManyOptions<Country> = {
            relations: { continent: true }
        }

      const allCountries = await Country.find(findOptions);
  
      return allCountries;
    }

    @Query(() => Country)
    async getCountry(@Arg("code") code: string) {
        const country = await Country.findOneByOrFail({ code });
        return country;
    }

    @Query(() => [Country])
    async getCountriesByContinent(@Arg("continentId") continentId: number) {
      const countries = await Country.find({
        where: {
          continent: {
            id: continentId 
          }
        }
      })
      return countries;
    }

    @Mutation(() => ID)
    async createCountry(@Arg("data") data: CountryInput) {
        const country = Country.create({
            ...data
        });
        await country.save();
        return country.id; 

    }


  }