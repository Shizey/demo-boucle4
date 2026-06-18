export interface User {
  id: number;
  email: string;
  passwordHash: string;
}

const users: User[] = [];
let nextId = 1;

export const userStore = {
  findByEmail(email: string): User | undefined {
    return users.find((u) => u.email === email.toLowerCase());
  },

  create(email: string, passwordHash: string): User {
    const user: User = { id: nextId++, email: email.toLowerCase(), passwordHash };
    users.push(user);
    return user;
  },
};
