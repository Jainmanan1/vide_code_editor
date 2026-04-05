import { Templates } from "@prisma/client";

export interface User {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: string;
  updatedAt: Date;
  createdAt: Date;
}

export interface Project {
  id: string;
  title: string;
  description: string | null;
  template: Templates;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  user: User;
  starmark?: { isMarked: boolean }[];
}
