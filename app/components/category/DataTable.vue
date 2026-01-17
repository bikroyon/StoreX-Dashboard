<script setup lang="ts">
const data = [
  {
    id: "01",
    image: "https://placehold.co/600x400",
    name: "Electronics",
    description: "Electronic devices and accessories",
    status: true,
    total_products: 320,
    sub_categories: ["Mobile Phones", "Laptops", "Headphones"],
    created_at: "2024-01-05",
    updated_at: "2025-01-10",
  },
  {
    id: "02",
    image: "https://placehold.co/600x400",
    name: "Fashion",
    description: "Clothing, shoes and lifestyle products",
    status: true,
    total_products: 210,
    sub_categories: ["Men", "Women", "Kids"],
    created_at: "2024-02-12",
    updated_at: "2025-01-08",
  },
  {
    id: "03",
    image: "https://placehold.co/600x400",
    name: "Home & Kitchen",
    description: "Home appliances and kitchen essentials",
    status: false,
    total_products: 95,
    sub_categories: ["Cookware", "Furniture"],
    created_at: "2024-03-20",
    updated_at: "2024-12-30",
  },
  {
    id: "04",
    image: "https://placehold.co/600x400",
    name: "Beauty & Health",
    description: "Personal care and beauty products",
    status: true,
    total_products: 150,
    sub_categories: ["Skincare", "Haircare", "Makeup"],
    created_at: "2024-04-15",
    updated_at: "2025-01-02",
  },
  {
    id: "05",
    image: "https://placehold.co/600x400",
    name: "Sports & Fitness",
    description: "Fitness equipment and sports accessories",
    status: false,
    total_products: 60,
    sub_categories: ["Gym Equipment", "Outdoor Sports"],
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
          <TableHead class="">ID</TableHead>
          <TableHead>Icon</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Sub Categories</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Total Products</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Updated At</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow v-for="category in data" :key="category.id">
          <TableCell class="font-medium">
            {{ category.id }}
          </TableCell>

          <TableCell>
            <img
              :src="category.image"
              :alt="category.name"
              class="w-12 h-12 object-cover rounded-md"
            />
          </TableCell>

          <TableCell>
            <div class="font-medium">{{ category.name }}</div>
            <div class="text-xs text-muted-foreground">
              {{ category.description }}
            </div>
          </TableCell>

          <!-- Sub Categories -->
          <TableCell>
            <div class="flex flex-wrap gap-1">
              <span
                v-for="(sub, index) in category.sub_categories"
                :key="index"
                class="px-2 py-0.5 text-xs rounded-md bg-muted"
              >
                {{ sub }}
              </span>
            </div>
          </TableCell>

          <!-- Status -->
          <TableCell>
            <span
              :class="
                category.status
                  ? 'text-green-600 font-medium'
                  : 'text-red-500 font-medium'
              "
            >
              {{ category.status ? "Active" : "Inactive" }}
            </span>
          </TableCell>

          <TableCell>
            {{ category.total_products }}
          </TableCell>

          <TableCell>
            {{ category.created_at }}
          </TableCell>

          <TableCell>
            {{ category.updated_at }}
          </TableCell>

          <TableCell>
            <ProductsDataTableRowActions />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </Card>
  <ProductsDataTablePagination />
</template>
