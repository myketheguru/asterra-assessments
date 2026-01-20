import { ApiRouter } from '@/app/routers/api-router';
import { HealthRouter } from '@/app/routers/health-router';
import type { BaseRouter } from '@/app/routers/base-router';
import { UserRouter } from '@/app/routers/user.router';
import { HobbyRouter } from '@/app/routers/hobby.router';
import type { ContainerBuilder } from '@/container/container';
import { ROUTERS_DI_TYPES } from '@/container/routers/di-types';

export const registerRouters = (containerBuilder: ContainerBuilder) => {
  const builder = new RoutersContainerBuilder(containerBuilder)
    .registerRouters();

  return builder;
};

/**
 * This class is used to register all the routers in the container
 */
class RoutersContainerBuilder {
  constructor(private readonly containerBuilder: ContainerBuilder) {}

  registerRouters() {
    this.containerBuilder.registerActions.push((container) => {
      container.bind<BaseRouter>(ROUTERS_DI_TYPES.ApiRouter).to(ApiRouter).inSingletonScope();
    });
    this.containerBuilder.registerActions.push((container) => {
      container.bind<BaseRouter>(ROUTERS_DI_TYPES.UsersRouter).to(UserRouter).inSingletonScope();
    });
    this.containerBuilder.registerActions.push((container) => {
      container.bind<BaseRouter>(ROUTERS_DI_TYPES.HobbyRouter).to(HobbyRouter).inSingletonScope();
    });
    this.containerBuilder.registerActions.push((container) => {
      container.bind<BaseRouter>(ROUTERS_DI_TYPES.HealthRouter).to(HealthRouter).inSingletonScope();
    });

    return this.containerBuilder;
  }
}