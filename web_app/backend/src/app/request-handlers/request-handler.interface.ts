import type { Request, Response, NextFunction } from 'express';

export interface IRequestHandler<TResponseBody = any> {
  handler(req: Request, res: Response<TResponseBody>, next: NextFunction): void | Promise<void>;
}