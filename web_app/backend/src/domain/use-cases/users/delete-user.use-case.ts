import { IUseCase } from '@/core/use-case/use-case.interface';
import { UserRepository } from '@/domain/repositories/user.repository';
import { right, left } from '@/core/result/result';
import type { Result } from '@/core/result/result';
import { inject, injectable } from 'inversify';
import { REPOSITORIES_DI_TYPES } from '@/container/repositories/di-types';

export interface DeleteUserUseCaseParams {
  id: number;
}

@injectable()
export class DeleteUserUseCase implements IUseCase<DeleteUserUseCaseParams, void, { error: Error }> {
  constructor(
    @inject(REPOSITORIES_DI_TYPES.UserRepository)
    private readonly userRepository: UserRepository
  ) {}

  async execute(params: DeleteUserUseCaseParams): Promise<Result<void, { error: Error }>> {
    const result = await this.userRepository.delete(params.id);

    if (result.isFailure()) {
      return left(result.failure);
    }

    return right(undefined);
  }
}
