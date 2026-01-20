import { inject, injectable } from 'inversify';

import { BaseRouter } from '@/app/routers/base-router';
import { ROUTERS_DI_TYPES } from '@/container/routers/di-types';

@injectable()
class ApiRouter extends BaseRouter {
  constructor(
    @inject(ROUTERS_DI_TYPES.UsersRouter) private readonly usersRouter: BaseRouter,
    @inject(ROUTERS_DI_TYPES.HobbyRouter) private readonly hobbyRouter: BaseRouter,
    @inject(ROUTERS_DI_TYPES.HealthRouter) private readonly healthRouter: BaseRouter,
  ) {
    super();
  }

  setupRoutes() {
    this.router.use('/api/users', this.usersRouter.getRouter());
    this.router.use('/api/hobbies', this.hobbyRouter.getRouter());
    this.router.use('/api/health', this.healthRouter.getRouter());
  }
}

export { ApiRouter };
