import { User } from "../domain/user"
import { UserRepository } from "./user-repository"

import { 
    createLRUCacheProvider, 
    LRUCacheProvider
 } from "../utils/lru-cache"

 export class CachedUserRepository implements UserRepository {
    private readonly cache: LRUCacheProvider<User> = createLRUCacheProvider<User>({
            ttl: 60000,
            itemLimit: 1000,
        });

    constructor (private readonly dbRepository: UserRepository) {
    }

    async getById(id: string): Promise<User | null> {
        // check cache
        const cachedUser = this.cache.get(id);
        if (cachedUser) {
            return cachedUser;
        }

        // read from db
        const user = await this.dbRepository.getById(id);
        if (!user) return null;

        // populate cache
        this.cache.set(id, user);
        return user;
    }

    async getAll(): Promise<User[]> {
        // Usuall skip cache for bulk reads
        return this.dbRepository.getAll();
    }

    async getUserByEmail(email: string): Promise<User | null> {
        const user = await this.dbRepository.getUserByEmail(email);
        if (!user) return null;

        // Hydrate cache by ID
        this.cache.set(user.id, user);
        return user;
    }

    async save(user: User) : Promise<void> {
        await this.dbRepository.save(user);
        this.cache.set(user.id, user);
    }
 }