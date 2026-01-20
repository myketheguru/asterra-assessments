import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { DeleteUserUseCase } from '@/domain/use-cases/users/delete-user.use-case';
import { USE_CASES_DI_TYPES } from '@/container/use-cases/di-types';
import { IRequestHandler } from '../request-handler.interface';

@injectable()
export class DeleteUserHandler implements IRequestHandler<void> {
  constructor(
    @inject(USE_CASES_DI_TYPES.DeleteUserUseCase)
    private readonly deleteUserUseCase: DeleteUserUseCase,
  ) {}

  async handler(req: Request, res: Response): Promise<void> {
    const { id } = req.params;

    const result = await this.deleteUserUseCase.execute({ id: Number(id) });

    if (result.isFailure()) {
      res.status(400).json({ error: result.failure.error.message });
      return;
    }

    res.status(204).send();
  }
}
