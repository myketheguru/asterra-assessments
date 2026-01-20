import { Router } from 'express';
import { inject, injectable } from 'inversify';
import { BaseRouter } from './base-router';
import { GetAllUsersHandler } from '../request-handlers/users/get-all-users.handler';
import { AddUserHandler } from '../request-handlers/users/add-user.handler';
import { DeleteUserHandler } from '../request-handlers/users/delete-user.handler';
import { REQUEST_HANDLERS_DI_TYPES } from '@/container/request-handlers/di-types';

@injectable()
export class UserRouter extends BaseRouter {
  constructor(
    @inject(REQUEST_HANDLERS_DI_TYPES.GetAllUsersRequestHandler) private readonly getAllUsersHandler: GetAllUsersHandler,
    @inject(REQUEST_HANDLERS_DI_TYPES.AddUserRequestHandler) private readonly addUserHandler: AddUserHandler,
    @inject(REQUEST_HANDLERS_DI_TYPES.DeleteUserRequestHandler) private readonly deleteUserHandler: DeleteUserHandler,
  ) {
    super();
  }

  setupRoutes(): void {
    this.router.get('/', this.getAllUsersHandler.handler.bind(this.getAllUsersHandler));
    this.router.post('/', this.addUserHandler.handler.bind(this.addUserHandler));
    this.router.delete('/:id', this.deleteUserHandler.handler.bind(this.deleteUserHandler));
  }
}