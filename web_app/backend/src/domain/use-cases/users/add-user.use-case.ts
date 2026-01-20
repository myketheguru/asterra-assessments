import { IUseCase } from '@/core/use-case/use-case.interface';
import { User } from '@/domain/models/user/user';
import { UserRepository } from '@/domain/repositories/user.repository';
import { right, left } from '@/core/result/result';
import type { Result } from '@/core/result/result';
import { inject, injectable } from 'inversify';
import { REPOSITORIES_DI_TYPES } from '@/container/repositories/di-types';

export interface AddUserUseCaseParams {
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
}

@injectable()
export class AddUserUseCase implements IUseCase<AddUserUseCaseParams, User, { error: Error }> {
  constructor(
    @inject(REPOSITORIES_DI_TYPES.UserRepository)
    private readonly userRepository: UserRepository
  ) {}

  async execute(params: AddUserUseCaseParams): Promise<Result<User, { error: Error }>> {
    const user = new User({
      firstName: params.firstName,
      lastName: params.lastName,
      address: params.address,
      phoneNumber: params.phoneNumber,
    });

    const result = await this.userRepository.create(user);

    if (result.isFailure()) {
      return left(result.failure);
    }

    if (!result.value) {
      return left({ error: new Error('Failed to create user') });
    }

    return right(result.value);
  }
}
