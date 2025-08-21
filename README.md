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




