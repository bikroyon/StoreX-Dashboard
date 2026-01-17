<script setup lang="ts">
const data = [
  {
    id: "01",
    image: "https://placehold.co/600x400",
    name: "T-shirt",
    description: "Comfortable cotton t-shirt",
    status: true,
    category: "Clothing",
    brand: "Nike",
    variants: [
      { size: "XL", color: "Blue", price: 1200, sku: "TSH-XL-BL", stock: 15 },
      { size: "L", color: "Red", price: 1100, sku: "TSH-L-RED", stock: 10 },
    ],
    created_at: "2024-01-05",
    updated_at: "2025-01-10",
  },
  {
    id: "02",
    image: "https://placehold.co/600x400",
    name: "Running Shoes",
    description: "Lightweight running shoes",
    status: true,
    category: "Footwear",
    brand: "Adidas",
    variants: [
      { size: "9", color: "Black", price: 3500, sku: "RS-9-BLK", stock: 20 },
      { size: "10", color: "White", price: 3600, sku: "RS-10-WHT", stock: 8 },
      { size: "10", color: "White", price: 3600, sku: "RS-10-WHT", stock: 8 },
      { size: "10", color: "White", price: 3600, sku: "RS-10-WHT", stock: 8 },
      { size: "10", color: "White", price: 3600, sku: "RS-10-WHT", stock: 8 },
      { size: "10", color: "White", price: 3600, sku: "RS-10-WHT", stock: 8 },
    ],
    created_at: "2024-02-12",
    updated_at: "2025-01-08",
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
          <TableHead>Product</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Brand</TableHead>
          <TableHead>Variants</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Updated At</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow v-for="product in data" :key="product.id">
          <!-- ID -->
          <TableCell class="font-medium">{{ product.id }}</TableCell>

          <!-- Product: Image + Name + Description -->
          <TableCell>
            <div class="flex items-center gap-3">
              <img
                :src="product.image"
                :alt="product.name"
                class="w-12 h-12 object-cover rounded-md border"
              />
              <div>
                <div class="font-medium">{{ product.name }}</div>
                <div class="text-xs text-muted-foreground line-clamp-1">
                  {{ product.description }}
                </div>
              </div>
            </div>
          </TableCell>

          <!-- Category -->
          <TableCell>{{ product.category }}</TableCell>

          <!-- Brand -->
          <TableCell>{{ product.brand }}</TableCell>

          <!-- Variants -->
          <TableCell>
            <div class="flex flex-wrap gap-1">
              <span
                v-for="(variant, idx) in product.variants"
                :key="idx"
                class="px-2 py-0.5 text-xs rounded-md bg-muted"
              >
                {{ variant.size }} / {{ variant.color }} - {{ variant.price }}/- ({{ variant.stock }})
              </span>
            </div>
          </TableCell>

          <!-- Status -->
          <TableCell>
            <span
              :class="product.status ? 'text-green-600 font-medium' : 'text-red-500 font-medium'"
            >
              {{ product.status ? "Active" : "Inactive" }}
            </span>
          </TableCell>

          <!-- Created / Updated -->
          <TableCell>{{ product.created_at }}</TableCell>
          <TableCell>{{ product.updated_at }}</TableCell>

          <!-- Actions -->
          <TableCell>
            <ProductsDataTableRowActions />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </Card>

  <ProductsDataTablePagination />
</template>
