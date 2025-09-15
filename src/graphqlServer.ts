// src/graphqlServer.ts
import "reflect-metadata";
import { ApolloServer } from "apollo-server";
import { buildSchema } from "type-graphql";
import { dataSource } from "./config/db";
import CountryResolver from "./resolvers/CountryResolver";

async function startGraphQLServer() {
  // 1. Connect to your database (TypeORM)
  await dataSource.initialize();

  // 2. Build the GraphQL schema from your resolvers
  const schema = await buildSchema({
    resolvers: [CountryResolver], // Add more resolvers as needed
  });

  // 3. Start Apollo Server on port 4000
  const server = new ApolloServer({ schema });

  const { url } = await server.listen(4000);
  console.log(`🚀 GraphQL Server is running at ${url}`);
}

startGraphQLServer();
