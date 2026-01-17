<template>
   <div class="w-full flex flex-col items-stretch gap-4">
    <div class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">
          All Products
        </h2>
        <p class="text-muted-foreground">
          See All Products here
        </p>
      </div>
      <div>
        <NuxtLink to="/products/add">
          <Button variant="outline" size="lg">Add New Products <Icon name="ic:outline-add-circle"/> </Button>
        </NuxtLink>
      </div>
    </div>


    <ProductsDataTable/>
  </div>
</template>

<script setup lang="ts">
import { useProductStore } from '@/store/product'

const productsStore = useProductStore()

onMounted(() => {
  productsStore.fetchProducts()
})
</script>

<style scoped>
/* Optional custom styles */
</style>
