<script setup lang="ts">
import DataTableViewOptions from "./DataTableViewOptions.vue";
const pageSize = ref(10);
</script>

<template>
  <div class="flex items-center justify-between">
    <div class="flex justify-start items-center space-x-2">
      <Input
        placeholder="Filter Products..."
        class="h-10 w-[150px] lg:w-[250px]"
        @input=""
      />
      <ProductsDataTableFilter />
    </div>
    <div class="flex flex-row gap-2">
      <!-- Right controls -->
      <div class="flex items-center space-x-6 lg:space-x-8">
        <!-- Rows per page -->
        <div class="flex items-center h-10 space-x-2">
          <p class="text-sm font-medium">Data Per page</p>

          <Select :model-value="`${pageSize}`">
            <SelectTrigger class="h-10 w-[70px]">
              <SelectValue :placeholder="`${pageSize}`" />
            </SelectTrigger>
            <SelectContent side="top">
              <SelectItem
                v-for="size in [10, 20, 30, 40, 50]"
                :key="size"
                :value="`${size}`"
              >
                {{ size }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <DataTableViewOptions />
    </div>
  </div>
</template>
