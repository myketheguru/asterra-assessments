import { IUseCase } from '@/core/use-case/use-case.interface';
import { User } from '@/domain/models/user/user';
import { UserRepository } from '@/domain/repositories/user.repository';
import { right, left } from '@/core/result/result';
import type { Result } from '@/core/result/result';
import { inject, injectable } from 'inversify';
import { REPOSITORIES_DI_TYPES } from '@/container/repositories/di-types';

@injectable()
export class GetAllUsersUseCase implements IUseCase<void, User[], { error: Error }> {
  constructor(
    @inject(REPOSITORIES_DI_TYPES.UserRepository)
    private readonly userRepository: UserRepository
  ) {}

  async execute(): Promise<Result<User[], { error: Error }>> {
    const users = await this.userRepository.findAll();

    if (!users || users.length === 0) {
      return left({ error: new Error('No users found') });
    }

    return right(users);
  }
}
