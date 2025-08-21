# Employee Recognition GraphQL API

## Overview
This project implements a GraphQL API for a real-time employee recognition system. A simple GraphQL API built with Apollo Server and TypeScript that supports queries, mutations, and real-time subscriptions for employee recognitions.Employees can send kudos (with messages and emojis), view recognitions, and receive live updates. The API is designed to be extensible for future features such as badges, reactions, and analytics.




## Tech Stack
- **Node.js** + **TypeScript**
- **Apollo Server** (GraphQL)
- **GraphQL Subscriptions** with PubSub
- In-memory data store



## Features

- **GraphQL Queries** to fetch recognitions and analytics  
- **Mutations** to send new recognitions  
- **Subscriptions** for real-time updates over WebSocket  

## Requirements

- Node.js v16+  
- npm (comes with Node.js)

## Getting Started

1. Clone the repository and install dependencies:
   npm install

2.Start the development server:

   npm run dev


3.The server will be available at:

   HTTP: http://localhost:4000/graphql


4.Example Operations
-> Query recognitions
query {
  myRecognitions(userId: "1") {
    id
    message
    emoji
    createdAt
  }
}

-> Send a recognition
mutation {
  sendRecognition(
    receiverId: "2"
    message: "Great job on the project!"
    emoji: "🎉"
    visibility: "PUBLIC"
  ) {
    id
    message
    createdAt
  }
}

-> Subscribe to recognitions
subscription {
  recognitionReceived(userId: "2") {
    id
    message
    emoji
    visibility
    sender { name }
    createdAt
  }
}

## Notes:

->Subscriptions are powered by a simple in-memory PubSub.

->Data is stored in memory and resets on server restart.


## Roles: EMPLOYEE, MANAGER, HR, ADMIN (demo uses header x-user-id to pick a user).

->Visibility rules:

-PUBLIC: everyone allowed to query can see.

-PRIVATE: only sender or receiver sees it.

- ANONYMOUS: visible like PUBLIC, but sender is hidden from non-receiver viewers.

- Team views: teamRecognitions(teamId) allowed for the team’s MANAGER or HR.

##Decisions & Trade-offs

First we have to get the requirements. Since the problem statement mentioned “evolving and conflicting requirements,” I designed the schema to be extensible.

Instead of building a full authentication/authorization system, I modeled role and visibility in the schema. This allows future integration with real identity providers, while still letting the API enforce basic access control rules now.

I chose GraphQL Subscriptions for real-time notifications. The trade-off is that not all clients support WebSockets.

For this project, I used in-memory arrays (users and recognitions) to keep the implementation simple and testable because data will not persist across server restarts. 

Here is the separation of the files and their use case

schema.ts → GraphQL schema

resolvers.ts → business logic

data.ts → mock storage

index.ts → server setup




