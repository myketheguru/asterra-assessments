import type { ContainerBuilder } from '@/container/container';
import { USE_CASES_DI_TYPES } from '@/container/use-cases/di-types';
import type { IUseCase } from '@/core/use-case/use-case.interface';
import { DeleteUserUseCase } from '@/domain/use-cases/users/delete-user.use-case';
import { GetAllUsersUseCase } from '@/domain/use-cases/users/get-all-users.use-case';
import { AddUserUseCase } from '@/domain/use-cases/users/add-user.use-case';
import { AddHobbyUseCase } from '@/domain/use-cases/hobbies/add-hobby.use-case';

export const registerUseCases = (containerBuilder: ContainerBuilder) => {
  const builder = new UseCasesContainerBuilder(containerBuilder)
    .registerUseCases();

  return builder;
};

/**
 * This class is used to register all the use cases in the container
 */
class UseCasesContainerBuilder {
  constructor(private readonly containerBuilder: ContainerBuilder) {}

  registerUseCases() {
    this
      .registerUserUseCases()
      .registerHobbyUseCases();

    return this.containerBuilder;
  }

  private registerUserUseCases() {
    this.containerBuilder.registerActions.push((container) => {
      container.bind<IUseCase>(USE_CASES_DI_TYPES.GetAllUsersUseCase).to(GetAllUsersUseCase).inSingletonScope();
    });

    this.containerBuilder.registerActions.push((container) => {
      container.bind<IUseCase>(USE_CASES_DI_TYPES.AddUserUseCase).to(AddUserUseCase).inSingletonScope();
    });

    this.containerBuilder.registerActions.push((container) => {
      container.bind<IUseCase>(USE_CASES_DI_TYPES.DeleteUserUseCase).to(DeleteUserUseCase).inSingletonScope();
    });

    return this;
  }

  private registerHobbyUseCases() {
    this.containerBuilder.registerActions.push((container) => {
      container.bind<IUseCase>(USE_CASES_DI_TYPES.AddHobbyUseCase).to(AddHobbyUseCase).inSingletonScope();
    });

    return this;
  }
}