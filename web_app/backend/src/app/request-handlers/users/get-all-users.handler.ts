import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'inversify';
import { GetAllUsersUseCase } from '@/domain/use-cases/users/get-all-users.use-case';
import { USE_CASES_DI_TYPES } from '@/container/use-cases/di-types';
import { IRequestHandler } from '../request-handler.interface';
import { User } from '@/domain/models/user/user';

@injectable()
export class GetAllUsersHandler implements IRequestHandler<User[]> {
  constructor(
    @inject(USE_CASES_DI_TYPES.GetAllUsersUseCase)
    private readonly getAllUsersUseCase: GetAllUsersUseCase,
  ) {}

  async handler(req: Request, res: Response): Promise<void> {
    const result = await this.getAllUsersUseCase.execute();

    if (result.isFailure()) {
      res.status(400).json({ error: result.failure.error.message });
      return;
    }

    res.status(200).json(result.value);
  }
}
