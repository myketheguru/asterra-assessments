import type { ContainerBuilder } from '@/container/container';
import { SERVICES_DI_TYPES } from '@/container/services/di-types';
import { booleanEnv, mandatoryEnv, mandatoryIntegerEnv } from '@/core/env/env';
import type { IDatabase, DatabaseConfig } from '@/infra/database/database';
import { Database } from '@/infra/database/database';

export const registerServices = (containerBuilder: ContainerBuilder) => {
  const builder = new ServicesContainerBuilder(containerBuilder).registerServices();
  return builder;
};

/**
 * This class is used to register all the services in the container
 */
class ServicesContainerBuilder {
  constructor(private readonly containerBuilder: ContainerBuilder) {}

  registerServices() {
    return this.containerBuilder;
  }
}