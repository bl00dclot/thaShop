import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const products = sqliteTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  price: text('price').notNull(),
  description: text('description').notNull(),
  image: text('image').notNull(),
  inStock: integer('in_stock', { mode: 'boolean' }).default(sql`0`).notNull(),
  createdAt: text('createdAt').default(sql`(current_timestamp)`).notNull(),
  updatedAt: text('updatedAt').default(sql`(current_timestamp)`).notNull()
});

export const orders = sqliteTable('orders', {
  id: text('id').primaryKey(),
  orderId: text('order_id').notNull().unique(),
  zkProofHash: text('zk_proof_hash').notNull(),
  paymentTxHash: text('payment_tx_hash').notNull(),
  status: text('status').notNull(),
  createdAt: text('createdAt').default(sql`(current_timestamp)`).notNull(),
  updatedAt: text('updatedAt').default(sql`(current_timestamp)`).notNull()
});

export type InsertProduct = typeof products.$inferInsert;
export type SelectProduct = typeof products.$inferSelect;

export type InsertOrder = typeof orders.$inferInsert;
export type SelectOrder = typeof orders.$inferSelect;