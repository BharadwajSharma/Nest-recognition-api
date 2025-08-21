import { v4 as uuidv4 } from "uuid";

export interface User {
  id: string;
  name: string;
  role: "EMPLOYEE" | "MANAGER" | "HR" | "ADMIN";
  teamId?: string;
}

export interface Recognition {
  id: string;
  sender: User | null;
  receiver: User;
  message: string;
  emoji: string;
  visibility: "PUBLIC" | "PRIVATE" | "ANONYMOUS";
  createdAt: string;
}

export const users: User[] = [
  { id: "1", name: "Alice", role: "EMPLOYEE", teamId: "T1" },
  { id: "2", name: "Bob", role: "EMPLOYEE", teamId: "T1" },
  { id: "3", name: "Carol", role: "MANAGER", teamId: "T1" },
];

export const recognitions: Recognition[] = [];

export function addRecognition(
  sender: User | null,
  receiver: User,
  message: string,
  emoji: string,
  visibility: "PUBLIC" | "PRIVATE" | "ANONYMOUS"
): Recognition {
  const recognition: Recognition = {
    id: uuidv4(),
    sender: visibility === "ANONYMOUS" ? null : sender,
    receiver,
    message,
    emoji,
    visibility,
    createdAt: new Date().toISOString(),
  };
  recognitions.push(recognition);
  return recognition;
}
