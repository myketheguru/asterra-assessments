import { HealthRequestHandler } from '@/app/request-handlers/health/queries/health-request-handler';
import { AddHobbyHandler } from '@/app/request-handlers/hobbies/add-hobby.handler';
import type { IRequestHandler } from '@/app/request-handlers/request-handler.interface';
import { AddUserHandler } from '@/app/request-handlers/users/add-user.handler';
import { DeleteUserHandler } from '@/app/request-handlers/users/delete-user.handler';
import { GetAllUsersHandler } from '@/app/request-handlers/users/get-all-users.handler';
import type { ContainerBuilder } from '@/container/container';
import { REQUEST_HANDLERS_DI_TYPES } from '@/container/request-handlers/di-types';

export const registerRequestHandlers = (containerBuilder: ContainerBuilder) => {
  const builder = new RequestHandlersContainerBuilder(containerBuilder)
    .registerRequestHandlers();

  return builder;
};

/**
 * This class is used to register all the request handlers in the container
 */
class RequestHandlersContainerBuilder {
  constructor(private readonly containerBuilder: ContainerBuilder) {}

  registerRequestHandlers() {
    this
      .registerUsersRequestHandlers()
      .registerHealthRequestHandlers()
      .registerHobbyRequestHandlers();

    return this.containerBuilder;
  }

  private registerUsersRequestHandlers() {
    this.containerBuilder.registerActions.push((container) => {
      container.bind<IRequestHandler>(REQUEST_HANDLERS_DI_TYPES.GetAllUsersRequestHandler).to(GetAllUsersHandler).inSingletonScope();
    });

    this.containerBuilder.registerActions.push((container) => {
      container.bind<IRequestHandler>(REQUEST_HANDLERS_DI_TYPES.AddUserRequestHandler).to(AddUserHandler).inSingletonScope();
    });

    this.containerBuilder.registerActions.push((container) => {
      container.bind<IRequestHandler>(REQUEST_HANDLERS_DI_TYPES.DeleteUserRequestHandler).to(DeleteUserHandler).inSingletonScope();
    });

    return this;
  }

  private registerHealthRequestHandlers() {
    this.containerBuilder.registerActions.push((container) => {
      container.bind<IRequestHandler>(REQUEST_HANDLERS_DI_TYPES.HealthRequestHandler).to(HealthRequestHandler).inSingletonScope();
    });

    return this;
  }

  private registerHobbyRequestHandlers() {
    this.containerBuilder.registerActions.push((container) => {
      container.bind<IRequestHandler>(REQUEST_HANDLERS_DI_TYPES.AddHobbyRequestHandler).to(AddHobbyHandler).inSingletonScope();
    });

    return this;
  }
}