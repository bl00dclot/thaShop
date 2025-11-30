import { db } from './index';
import { products } from './schema';
import { eq } from 'drizzle-orm';

export async function seedDatabase() {
  console.log('🌱 Checking if database needs seeding...');

  // Check if already seeded
  const existingProducts = await db.select().from(products);
  
  if (existingProducts.length > 0) {
    console.log('✅ Database already seeded, skipping...');
    return;
  }

  console.log('🌱 Seeding database...');

  // Seed products
  await db.insert(products).values([
    {
      id: 'prod_1',
      name: 'Product 1',
      price: '29.99',
      description: 'Amazing product description',
      image: '',
      inStock: true
    },
    {
      id: 'prod_2',
      name: 'Product 2',
      price: '49.99',
      description: 'Another great product',
      image: 'https://placehold.co/600x400',
      inStock: true
    },
    {
      id: 'prod_3',
      name: 'Product 3',
      price: '19.99',
      description: 'Budget-friendly option',
      image: 'https://placehold.co/600x400',
      inStock: false
    }
  ]);

  console.log('✅ Database seeded successfully!');
}