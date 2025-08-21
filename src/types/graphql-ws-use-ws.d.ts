declare module 'graphql-ws/lib/use/ws' {
  import { Server as WebSocketServer } from 'ws';
  import { GraphQLSchema } from 'graphql';

  // Minimal typing just to satisfy TS for this project
  export function useServer(
    options: { schema: GraphQLSchema; [key: string]: any },
    wsServer: WebSocketServer
  ): { dispose: () => Promise<void> };
}
