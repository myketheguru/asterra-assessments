import { User } from '@/domain/models/user/user';
import type { Result } from '@/core/result/result';

export interface UserRepository {
  findAll(): Promise<User[] | null>;
  create(user: User): Promise<Result<User, { error: Error }>>;
  delete(id: number): Promise<Result<void, { error: Error }>>;
}
