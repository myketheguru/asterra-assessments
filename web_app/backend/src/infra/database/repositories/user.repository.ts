import { UserRepository } from '@/domain/repositories/user.repository';
import { User } from '@/domain/models/user/user';
import { right, left } from '@/core/result/result';
import type { Result } from '@/core/result/result';
import { inject, injectable } from 'inversify';
import { IDatabase } from '@/infra/database/database';
import { users } from '@/infra/database/schemas/users';
import { eq } from 'drizzle-orm';

import { DATABASE_DI_TYPES } from '@/container/database/di-types';

@injectable()
export class UserRepositoryImpl implements UserRepository {
  constructor(@inject(DATABASE_DI_TYPES.Database) private readonly database: IDatabase) {}

  async findAll(): Promise<User[] | null> {
    const db = this.database.getInstance();
    const result = await db.query.users.findMany();
    return result.map((user: any) => new User(user));
  }

  async create(user: User): Promise<Result<User, { error: Error }>> {
    try {
      const db = this.database.getInstance();
      const result = await db.insert(users).values(user.toObject()).returning();
      return right(new User(result[0]));
    } catch (error) {
      return left({ error: error as Error });
    }
  }

  async delete(id: number): Promise<Result<void, { error: Error }>> {
    try {
      const db = this.database.getInstance();
      await db.delete(users).where(eq(users.id, id));
      return right(undefined);
    } catch (error) {
      return left({ error: error as Error });
    }
  }
}
