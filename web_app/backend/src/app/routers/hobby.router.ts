import { Router } from 'express';
import { inject, injectable } from 'inversify';
import { BaseRouter } from './base-router';
import { AddHobbyHandler } from '../request-handlers/hobbies/add-hobby.handler';
import { REQUEST_HANDLERS_DI_TYPES } from '@/container/request-handlers/di-types';

@injectable()
export class HobbyRouter extends BaseRouter {
  constructor(
    @inject(REQUEST_HANDLERS_DI_TYPES.AddHobbyRequestHandler) private readonly addHobbyHandler: AddHobbyHandler,
  ) {
    super();
  }

  setupRoutes(): void {
    this.router.post('/', this.addHobbyHandler.handler.bind(this.addHobbyHandler));
  }
}