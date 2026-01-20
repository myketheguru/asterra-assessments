import type { ContainerBuilder } from '@/container/container';
import { REPOSITORIES_DI_TYPES } from '@/container/repositories/di-types';
import { UserRepository } from '@/domain/repositories/user.repository';
import { UserRepositoryImpl } from '@/infra/database/repositories/user.repository';
import { HobbyRepository } from '@/domain/repositories/hobby.repository';
import { HobbyRepositoryImpl } from '@/infra/database/repositories/hobby.repository';

export const registerRepositories = (containerBuilder: ContainerBuilder) => {
  const builder = new RepositoriesContainerBuilder(containerBuilder)
    .registerRepositories();

  return builder;
};

/**
 * This class is used to register all the repositories in the container
 */
class RepositoriesContainerBuilder {
  constructor(private readonly containerBuilder: ContainerBuilder) {}

  registerRepositories() {
    this.registerUserRepository();
    this.registerHobbyRepository();

    return this.containerBuilder;
  }

  private registerUserRepository() {
    this.containerBuilder.registerActions.push((container) => {
      container.bind<UserRepository>(REPOSITORIES_DI_TYPES.UserRepository).to(UserRepositoryImpl).inSingletonScope();
    });

    return this;
  }

  private registerHobbyRepository() {
    this.containerBuilder.registerActions.push((container) => {
      container.bind<HobbyRepository>(REPOSITORIES_DI_TYPES.HobbyRepository).to(HobbyRepositoryImpl).inSingletonScope();
    });

    return this;
  }
}