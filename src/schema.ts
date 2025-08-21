import { gql } from "apollo-server";

export const typeDefs = gql`
  enum Visibility {
    PUBLIC
    PRIVATE
    ANONYMOUS
  }

  type User {
    id: ID!
    name: String!
    role: String! # EMPLOYEE, MANAGER, HR, ADMIN
    teamId: ID
  }

  type Recognition {
    id: ID!
    sender: User
    receiver: User!
    message: String!
    emoji: String!
    visibility: Visibility!
    createdAt: String!
  }

  type Analytics {
    totalRecognitions: Int!
    byTeam: [TeamAnalytics!]!
    byKeyword: [KeywordAnalytics!]!
  }

  type TeamAnalytics {
    teamId: ID!
    count: Int!
  }

  type KeywordAnalytics {
    keyword: String!
    count: Int!
  }

  type Query {
    myRecognitions(userId: ID!): [Recognition!]!
    teamRecognitions(teamId: ID!): [Recognition!]!
    recognitionAnalytics: Analytics!
  }

  type Mutation {
    sendRecognition(
      receiverId: ID!
      message: String!
      emoji: String!
      visibility: Visibility!
    ): Recognition!
  }

  type Subscription {
    recognitionReceived(userId: ID!): Recognition!
  }
`;

