import { Hobby } from '@/domain/models/hobby/hobby';
import type { Result } from '@/core/result/result';

export interface HobbyRepository {
  create(hobby: Hobby): Promise<Result<Hobby, { error: Error }>>;
}
