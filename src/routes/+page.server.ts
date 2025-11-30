// src/routes/products/+page.server.ts
import { db } from '$lib/server/db';
import { products } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  // Select all products - returns typed array
  const allProducts = await db.select().from(products);
  
  return {
    products: allProducts
  };
};