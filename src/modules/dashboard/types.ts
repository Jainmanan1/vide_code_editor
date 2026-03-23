

export interface User {
    id:string,
    name:string,
    email:string,
    image:string,
    role:string,
    updateAt:Date,
    createdAt:Date
}


export interface Project {
  id: string;
  title: string;
  description: string;
  template: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  user: User;
  Starmark: { isMarked: boolean }[];
}
