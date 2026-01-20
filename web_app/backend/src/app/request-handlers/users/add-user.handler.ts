import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'inversify';
import { AddUserUseCase } from '@/domain/use-cases/users/add-user.use-case';
import { USE_CASES_DI_TYPES } from '@/container/use-cases/di-types';
import { IRequestHandler } from '../request-handler.interface';
import { User } from '@/domain/models/user/user';

@injectable()
export class AddUserHandler implements IRequestHandler<User> {
  constructor(
    @inject(USE_CASES_DI_TYPES.AddUserUseCase)
    private readonly addUserUseCase: AddUserUseCase,
  ) {}

  async handler(req: Request, res: Response): Promise<void> {
    const { firstName, lastName, address, phoneNumber } = req.body;

    const result = await this.addUserUseCase.execute({
      firstName,
      lastName,
      address,
      phoneNumber,
    });

    if (result.isFailure()) {
      res.status(400).json({ error: result.failure.error.message });
      return;
    }

    res.status(201).json(result.value);
  }
}
