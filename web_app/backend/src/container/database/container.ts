import { Database, IDatabase } from '@/infra/database/database';
import { ContainerBuilder } from '@/container/container';
import { DATABASE_DI_TYPES } from '@/container/database/di-types';
import { booleanEnv, mandatoryEnv, mandatoryIntegerEnv } from '@/core/env/env';

export const registerDatabase = (containerBuilder: ContainerBuilder) => {
  const builder = new DatabaseContainerBuilder(containerBuilder)
    .registerDatabase();

  return builder;
};

/**
 * This class is used to register the database in the container
 */
class DatabaseContainerBuilder {
  constructor(private readonly containerBuilder: ContainerBuilder) {}

  registerDatabase() {
    this.containerBuilder.registerActions.push((container) => {
      const isTest = process.env.NODE_ENV === 'test';
      const host = isTest ? mandatoryEnv('TEST_DB_HOST') : mandatoryEnv('DB_HOST');
      const port = isTest ? mandatoryIntegerEnv('TEST_DB_PORT') : mandatoryIntegerEnv('DB_PORT');
      const username = mandatoryEnv('DB_USER');
      const password = mandatoryEnv('DB_PASSWORD');
      const database = isTest ? mandatoryEnv('TEST_DB_NAME') : mandatoryEnv('DB_NAME');
      const ssl = isTest ? false : booleanEnv('DB_SSL', false);

      container.bind<IDatabase>(DATABASE_DI_TYPES.Database).toConstantValue(
        new Database({
          host,
          port,
          username,
          password,
          database,
          ssl,
        }),
      );
    });

    return this;
  }
}