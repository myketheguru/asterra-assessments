import { serial, text, integer } from 'drizzle-orm/pg-core';
import { users } from './users';
import { michelEzeodaSchema } from './schema';

export const hobbies = michelEzeodaSchema.table('hobbies', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'no action', onUpdate: 'no action' }),
  hobby: text('hobby'),
});
