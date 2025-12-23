import { Client } from "../domain/client"
import { ClientRepository } from "./client-repository"

import { 
    createLRUCacheProvider, 
    LRUCacheProvider
 } from "../utils/lru-cache"

 export class CachedClientRepository implements ClientRepository {
    private readonly cache: LRUCacheProvider<Client> = createLRUCacheProvider<Client>({
            ttl: 60000,
            itemLimit: 1000,
        });

    constructor (private readonly dbRepostory: ClientRepository) {
    }

    async getById(id: string): Promise<Client | null> {
        // check cache
        const cachedUser = this.cache.get(id);
        if (cachedUser) {
            return cachedUser;
        }

        // read from db
        const user = await this.dbRepostory.getById(id);
        if (!user) return null;

        // populate cache
        this.cache.set(id, user);
        return user;
    }

    async getAll(): Promise<Client[]> {
        // Usuall skip cache for bulk reads
        return this.dbRepostory.getAll();
    }

    async save(client: Client) : Promise<void> {
        await this.dbRepostory.save(client);
        this.cache.set(client.id, client);
    }
 }