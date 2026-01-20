import { HobbyRepository } from '@/domain/repositories/hobby.repository';
import { Hobby } from '@/domain/models/hobby/hobby';
import { right, left } from '@/core/result/result';
import type { Result } from '@/core/result/result';
import { inject, injectable } from 'inversify';
import { IDatabase } from '@/infra/database/database';
import { hobbies } from '@/infra/database/schemas/hobbies';

import { DATABASE_DI_TYPES } from '@/container/database/di-types';

@injectable()
export class HobbyRepositoryImpl implements HobbyRepository {
  constructor(@inject(DATABASE_DI_TYPES.Database) private readonly database: IDatabase) {}

  async create(hobby: Hobby): Promise<Result<Hobby, { error: Error }>> {
    try {
      const db = this.database.getInstance();
      const result = await db.insert(hobbies).values(hobby.toObject()).returning();
      return right(new Hobby(result[0]));
    } catch (error) {
      return left({ error: error as Error });
    }
  }
}
