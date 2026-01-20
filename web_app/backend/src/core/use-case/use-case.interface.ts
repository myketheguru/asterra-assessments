import type { Result } from '@/core/result/result';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- We need to use any to be able to register the use cases in the container without having to specify the types
export interface IUseCase<TPayload = any, TResultResponse = any, TFailure extends { error: Error } = any> {
  execute(payload: TPayload): Promise<Result<TResultResponse, TFailure>>;
}