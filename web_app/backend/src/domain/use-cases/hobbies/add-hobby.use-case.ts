import { IUseCase } from '@/core/use-case/use-case.interface';
import { Hobby } from '@/domain/models/hobby/hobby';
import { HobbyRepository } from '@/domain/repositories/hobby.repository';
import { right, left } from '@/core/result/result';
import type { Result } from '@/core/result/result';
import { inject, injectable } from 'inversify';
import { REPOSITORIES_DI_TYPES } from '@/container/repositories/di-types';

export interface AddHobbyUseCaseParams {
  userId: number;
  hobby: string;
}

@injectable()
export class AddHobbyUseCase implements IUseCase<AddHobbyUseCaseParams, Hobby, { error: Error }> {
  constructor(
    @inject(REPOSITORIES_DI_TYPES.HobbyRepository)
    private readonly hobbyRepository: HobbyRepository
  ) {}

  async execute(params: AddHobbyUseCaseParams): Promise<Result<Hobby, { error: Error }>> {
    const hobby = new Hobby({
      userId: params.userId,
      hobby: params.hobby,
    });

    const result = await this.hobbyRepository.create(hobby);

    if (result.isFailure()) {
      return left(result.failure);
    }

    if (!result.value) {
      return left({ error: new Error('Failed to create hobby') });
    }

    return right(result.value);
  }
}
