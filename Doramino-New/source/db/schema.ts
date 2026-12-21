import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
export const requests = sqliteTable('early_access', {
  email:text('email').primaryKey(),
  agency:text('agency').notNull(),
  created:integer('created_at',{mode:'timestamp'}).notNull()
});
