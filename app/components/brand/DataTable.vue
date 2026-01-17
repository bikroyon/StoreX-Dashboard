<script setup lang="ts">
const data = [
  {
    id: "01",
    image: "https://placehold.co/600x400",
    name: "Nike",
    description:
      "Global sportswear brand known for athletic footwear and apparel.",
    status: true,
    total_products: 120,
    created_at: "2024-01-05",
    updated_at: "2025-01-10",
  },
  {
    id: "02",
    image: "https://placehold.co/600x400",
    name: "Adidas",
    description: "Premium sportswear and lifestyle brand from Germany.",
    status: true,
    total_products: 98,
    created_at: "2024-02-12",
    updated_at: "2025-01-08",
  },
  {
    id: "03",
    image: "https://placehold.co/600x400",
    name: "Puma",
    description: "Sport-inspired casual wear and performance footwear brand.",
    status: false,
    total_products: 45,
    created_at: "2024-03-20",
    updated_at: "2024-12-30",
  },
  {
    id: "04",
    image: "https://placehold.co/600x400",
    name: "Reebok",
    description: "Fitness-focused footwear and apparel brand.",
    status: true,
    total_products: 62,
    created_at: "2024-04-15",
    updated_at: "2025-01-02",
  },
  {
    id: "05",
    image: "https://placehold.co/600x400",
    name: "Under Armour",
    description: "High-performance sports clothing and accessories.",
    status: false,
    total_products: 34,
    created_at: "2024-05-01",
    updated_at: "2024-11-18",
  },
];
</script>

<template>
  <div>
    <ProductsDataTableToolbar />
  </div>
  <Card class="p-1.5">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Brand</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Total Products</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Updated At</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow v-for="brand in data" :key="brand.id">
          <!-- ID -->
          <TableCell class="font-medium">
            {{ brand.id }}
          </TableCell>

          <!-- Brand: Image + Name + Description -->
          <TableCell>
            <div class="flex items-center gap-3">
              <img
                :src="brand.image"
                :alt="brand.name"
                class="w-12 h-12 object-cover rounded-md border"
              />
              <div>
                <div class="font-medium">{{ brand.name }}</div>
                <div class="text-xs text-muted-foreground line-clamp-2">
                  {{ brand.description }}
                </div>
              </div>
            </div>
          </TableCell>

          <!-- Status -->
          <TableCell>
            <span
              :class="
                brand.status
                  ? 'text-green-600 font-medium'
                  : 'text-red-500 font-medium'
              "
            >
              {{ brand.status ? "Active" : "Inactive" }}
            </span>
          </TableCell>

          <!-- Total Products -->
          <TableCell>
            {{ brand.total_products }}
          </TableCell>

          <!-- Created -->
          <TableCell>
            {{ brand.created_at }}
          </TableCell>

          <!-- Updated -->
          <TableCell>
            {{ brand.updated_at }}
          </TableCell>

          <!-- Actions -->
          <TableCell>
            <BrandDataTableRowActions />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </Card>
  <BrandDataTablePagination />
</template>
