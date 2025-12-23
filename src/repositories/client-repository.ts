import { JSONFilePreset } from "lowdb/node";
import { Client } from "../domain/client.js";

export class ClientRepository {
  public async getById(id: string): Promise<Client | null> {
    const db = await JSONFilePreset("db.json", {
      clients: [],
      users: [],
    });
    const clients = db.data.clients as Client[];
    let c: Client | null = null;
    for (let i = 0; i < clients.length; i++) {
      if (clients[i].id === id) {
        c = clients[i];
        break;
      }
    }
    if (!c) {
      return null;
    }
    return {
      id: c.id,
      name: c.name,
    };
  }

  public async getAll(): Promise<Client[]> {
    const db = await JSONFilePreset("db.json", {
      clients: [],
      users: [],
    });
    const clients = db.data.clients as Client[];
    return clients;
  }

  public async save(client: Client): Promise<void> {
      const db = await JSONFilePreset("db.json", {
        clients: [],
        users: [],
      });
      const clients = db.data.clients as Client[];
  
      const existingIndex = clients.findIndex(u => u.id === client.id);
      if (existingIndex > 0) {
        // update existing client
        clients.push(client);
      }
      else {
        // insert new client
        clients.push(client);
      }
  
      // persist changes to disk
      await db.write();
    }
}
