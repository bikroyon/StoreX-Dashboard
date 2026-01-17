<template>
  <div class="w-full flex flex-col items-stretch gap-4">
    <div class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">All Categories</h2>
        <p class="text-muted-foreground">
          You can search, sort, Export All Data from here. Explore for all
          Feature.
        </p>
      </div>
      <div>
        <CategoryCreate />
      </div>
    </div>

    <CategoryDataTable />
  </div>
</template>

<script setup lang="ts">
import { useProductStore } from "@/store/product";

const productsStore = useProductStore();

onMounted(() => {
  productsStore.fetchProducts();
});
</script>

<style scoped>
/* Optional custom styles */
</style>
