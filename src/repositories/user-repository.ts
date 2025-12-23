import { JSONFilePreset } from "lowdb/node";
import { User } from "../domain/user.js";

export class UserRepository {

  public async getById(id: string): Promise<User | null> {
    const db = await JSONFilePreset("db.json", {
      clients: [],
      users: [],
    });
    const users = db.data.users as User[];
    let u: User | null = null;
    for (let i = 0; i < users.length; i++) {
      if (users[i].id === id) {
        u = users[i];
        break;
      }
    }
    if (!u) {
      return null;
    }
    return u;
  }

  public async getAll(): Promise<User[]> {
    const db = await JSONFilePreset("db.json", {
      clients: [],
      users: [],
    });
    const users = db.data.users as User[];
    return users;
  }

  public async getUserByEmail(email: String): Promise<User | null> {
    const db = await JSONFilePreset("db.json", {
      clients: [],
      users: [],
    });
    const users = db.data.users as User[];
    const user = users.find(u => u.email === email);

    return user ?? null;
  }

  

  public async save(user: User): Promise<void> {
    const db = await JSONFilePreset("db.json", {
      clients: [],
      users: [],
    });
    const users = db.data.users as User[];

    const existingIndex = users.findIndex(u => u.id === user.id);
    if (existingIndex > 0) {
      // update existing user
      users.push(user);
    }
    else {
      // insert new user
      users.push(user);
    }

    // persist changes to disk
    await db.write();
  }
}
