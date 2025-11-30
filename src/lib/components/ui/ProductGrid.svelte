<script lang="ts">
	import Card from '../Card.svelte';
	import type { products } from '$lib/server/db/schema';

	type Product = typeof products.$inferSelect;
	let { products }: { products: Product[] } = $props();
</script>


	<!-- Product Grid -->
		{#if products.length === 0}
  <div class="empty-state">
    <p>No products found</p>
  </div>
{:else}
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {#each products as product (product.id)}
      <Card {product} />
    {/each}
  </div>
{/if}
</div>

