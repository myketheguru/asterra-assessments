import { serial, text, varchar } from 'drizzle-orm/pg-core';
import { michelEzeodaSchema } from './schema';

export const users = michelEzeodaSchema.table('users', {
  id: serial('id').primaryKey(),
  firstName: text('first_name'),
  lastName: text('last_name'),
  address: text('address'),
  phoneNumber: varchar('phone_number', { length: 256 }),
});
