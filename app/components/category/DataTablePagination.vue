<script setup lang="ts">
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
const selectedRows = ref(0);
const totalRows = ref(100);


</script>

<template>
  <div class="flex items-center justify-between px-2">
    <!-- Left text -->
    <div class="flex-1 text-sm text-muted-foreground">
      Total 1999 Products.
    </div>

    <div class="flex flex-col gap-6">
      <Pagination
        v-slot="{ page }"
        :items-per-page="10"
        :total="30"
        :default-page="2"
      >
        <PaginationContent v-slot="{ items }">
          <PaginationPrevious />

          <template v-for="(item, index) in items" :key="index">
            <PaginationItem
              v-if="item.type === 'page'"
              :value="item.value"
              :is-active="item.value === page"
            >
              {{ item.value }}
            </PaginationItem>
          </template>

          <PaginationEllipsis :index="4" />

          <PaginationNext />
        </PaginationContent>
      </Pagination>
    </div>
  </div>
</template>
