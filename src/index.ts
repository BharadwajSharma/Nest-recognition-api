import express from "express";
import http from "http";
import { ApolloServer } from "apollo-server-express";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { WebSocketServer } from "ws";
import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";

// Use require to avoid TS typing issues with graphql-ws/lib/use/ws
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { useServer } = require("graphql-ws/lib/use/ws");

async function start() {
  // 1)I have build executable schema
  const schema = makeExecutableSchema({ typeDefs, resolvers });

  // 2) then create Express + HTTP server
  const app = express();
  const httpServer = http.createServer(app);

  // 3) Create WS server for subscriptions at /graphql
  const wsServer = new WebSocketServer({ server: httpServer, path: "/graphql" });
  const serverCleanup = useServer({ schema }, wsServer);

  // 4) Create ApolloServer with same schema
  const server = new ApolloServer({
    schema,
    context: () => ({
      user: { id: "1", name: "Alice", role: "EMPLOYEE", teamId: "T1" },
    }),
    plugins: [
      {
        async serverWillStart() {
          return {
            async drainServer() {
              await serverCleanup.dispose?.();
            },
          };
        },
      },
    ],
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  const PORT = 4000;
  httpServer.listen(PORT, () => {
    console.log(` HTTP endpoint ready at http://localhost:${PORT}/graphql`);
    console.log(` WS endpoint ready at ws://localhost:${PORT}/graphql`);
  });
}

start();
