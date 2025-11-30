import { seedDatabase } from '$lib/server/db/seed';
import { building } from '$app/environment';

if (!building) {
  await seedDatabase();
}

export async function handle({ event, resolve }) {
  return resolve(event);
}