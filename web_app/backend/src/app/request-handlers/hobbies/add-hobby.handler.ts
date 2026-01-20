import { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import { AddHobbyUseCase } from '@/domain/use-cases/hobbies/add-hobby.use-case';
import { USE_CASES_DI_TYPES } from '@/container/use-cases/di-types';
import { IRequestHandler } from '../request-handler.interface';
import { Hobby } from '@/domain/models/hobby/hobby';

@injectable()
export class AddHobbyHandler implements IRequestHandler<Hobby> {
  constructor(
    @inject(USE_CASES_DI_TYPES.AddHobbyUseCase)
    private readonly addHobbyUseCase: AddHobbyUseCase,
  ) {}

  async handler(req: Request, res: Response): Promise<void> {
    const { userId, hobby } = req.body;

    const result = await this.addHobbyUseCase.execute({
      userId,
      hobby,
    });

    if (result.isFailure()) {
      res.status(400).json({ error: result.failure.error.message });
      return;
    }

    res.status(201).json(result.value);
  }
}
