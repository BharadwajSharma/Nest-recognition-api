import { users, recognitions, addRecognition } from "./data";
import { pubsub, RECOGNITION_RECEIVED } from "./pubsub";

export const resolvers = {
  Query: {
    myRecognitions: (_: any, { userId }: { userId: string }) =>
      recognitions.filter(r => r.receiver.id === userId),

    teamRecognitions: (_: any, { teamId }: { teamId: string }) =>
      recognitions.filter(r => r.receiver.teamId === teamId),

    recognitionAnalytics: () => {
      const totalRecognitions = recognitions.length;

      const byTeam: Record<string, number> = {};
      const byKeyword: Record<string, number> = {};

      recognitions.forEach(r => {
        const team = r.receiver.teamId || "unknown";
        byTeam[team] = (byTeam[team] || 0) + 1;

        r.message.split(/\s+/).forEach(word => {
          const w = word.toLowerCase();
          if (!w) return;
          byKeyword[w] = (byKeyword[w] || 0) + 1;
        });
      });

      return {
        totalRecognitions,
        byTeam: Object.entries(byTeam).map(([teamId, count]) => ({ teamId, count })),
        byKeyword: Object.entries(byKeyword).map(([keyword, count]) => ({ keyword, count })),
      };
    },
  },

  Mutation: {
    sendRecognition: (
      _: any,
      { receiverId, message, emoji, visibility }: { receiverId: string; message: string; emoji: string; visibility: string },
      { user }: any
    ) => {
      const sender = users.find(u => u.id === user.id) || null;
      const receiver = users.find(u => u.id === receiverId);
      if (!receiver) throw new Error("Receiver not found");

      const recognition = addRecognition(sender, receiver, message, emoji, visibility as any);

      // real-time fan-out
      pubsub.publish(RECOGNITION_RECEIVED, { recognitionReceived: recognition, userId: receiverId });

      return recognition;
    },
  },

  Subscription: {
    recognitionReceived: {
      subscribe: (_: any, { userId }: { userId: string }) =>
        // Subscribe to all, filter in resolve
        pubsub.asyncIterator(RECOGNITION_RECEIVED),
      resolve: (payload: any, args: { userId: string }) => {
        // Only deliver if it matches the requested user
        if (payload.userId === args.userId) return payload.recognitionReceived;
        // If not for this user, drop the event by waiting for the next one
        return null;
      },
    },
  },
};
