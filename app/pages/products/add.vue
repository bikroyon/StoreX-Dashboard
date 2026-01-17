<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";

// --- Product Info ---
const productName = ref("");
const description = ref("");
const category = ref(null);
const brand = ref(null);
const tag = ref(null);
const status = ref(true);
const image = ref<string | null>(null);

// Example: fetch from database
const categories = [
  { id: 1, name: "Clothing" },
  { id: 2, name: "Footwear" },
  { id: 3, name: "Electronics" },
];

const brands = [
  { id: 1, name: "Nike" },
  { id: 2, name: "Adidas" },
  { id: 3, name: "Puma" },
];

const tags = [
  { id: 1, name: "Featured" },
  { id: 2, name: "Best Selling" },
  { id: 3, name: "Top Rated" },
  { id: 3, name: "Trending Now" },
  { id: 3, name: "New Arrival" },
];

// --- Dynamic Variants ---
const variantTypes = [
  { id: 1, name: "Size", attributes: ["S", "M", "L", "XL"] },
  {
    id: 2,
    name: "Color",
    attributes: ["Red", "Blue", "Green", "Black", "White"],
  },
  { id: 3, name: "Material", attributes: ["Cotton", "Polyester", "Silk"] },
];

const variants = ref([
  { variantType: null, attribute: null, sku: "", price: null, stock: null },
]);

// --- Variant Methods ---
function addVariant() {
  variants.value.push({
    variantType: null,
    attribute: null,
    sku: "",
    price: null,
    stock: null,
  });
}

function removeVariant(index: number) {
  variants.value.splice(index, 1);
}

// Get attributes for selected variant type
function availableAttributes(index: number) {
  const typeName = variants.value[index].variantType;
  if (!typeName) return [];
  const vt = variantTypes.find((v) => v.name === typeName);
  return vt ? vt.attributes : [];
}

// --- Image Upload ---
function handleImageUpload(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  image.value = URL.createObjectURL(file);
}

// --- Save Product ---
function saveProduct() {
  const payload = {
    name: productName.value,
    description: description.value,
    category: category.value,
    brand: brand.value,
    status: status.value,
    image: image.value,
    variants: variants.value,
  };
  console.log("Saving product:", payload);
}
</script>

<template>
  <div class="w-full flex flex-col items-stretch gap-4">
    <div class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Add New Product</h2>
        <p class="text-muted-foreground">
          Enter Proper Product Detials here. Click save when you're done.
        </p>
      </div>
      <div>
        <NuxtLink to="/products">
          <Button variant="outline" size="lg"
            >All Products <Icon name="ic:outline-add-circle" />
          </Button>
        </NuxtLink>
      </div>
    </div>
    <!-- Product Info -->
    <Card class="p-6 space-y-2">
      <h2 class="text-lg font-semibold">Basic Info</h2>
      <div class="grid gap-4">
        <!-- Name -->
        <div class="grid gap-1.5">
          <Label>Product Name</Label>
          <Input v-model="productName" placeholder="Enter product name" />
        </div>

        <!-- Description -->
        <div class="grid gap-1.5">
          <Label>Short Description</Label>
          <Textarea
            v-model="description"
            placeholder="Enter product description"
          />
        </div>

        <div class="flex justify-between items-center flex-row">
          <!-- Category -->
          <div class="grid gap-1.5">
            <Label>Category</Label>
            <Select v-model="category">
              <SelectTrigger>
                <SelectValue placeholder="Select Category" class="min-w-60" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  v-for="c in categories"
                  :key="c.id"
                  :value="c.name"
                  >{{ c.name }}</SelectItem
                >
              </SelectContent>
            </Select>
          </div>

          <!-- Brand -->
          <div class="grid gap-1.5">
            <Label>Brand</Label>
            <Select v-model="brand">
              <SelectTrigger>
                <SelectValue placeholder="Select Brand" class="min-w-60" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="b in brands" :key="b.id" :value="b.name">{{
                  b.name
                }}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <!-- Tag -->
          <div class="grid gap-1.5">
            <Label>Tags</Label>
            <Select v-model="tag">
              <SelectTrigger>
                <SelectValue placeholder="Select Tags..." class="min-w-60" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  v-for="tag in tags"
                  :key="tag.id"
                  :value="tag.name"
                  >{{ tag.name }}</SelectItem
                >
              </SelectContent>
            </Select>
          </div>
          <!-- Status -->
          <div class="flex items-center gap-2">
            <Toggle v-model:pressed="status">{{
              status ? "Active" : "Inactive"
            }}</Toggle>
          </div>
        </div>
      </div>
    </Card>

    <Card class="p-6 space-y-2">
      <h2 class="text-lg font-semibold">Variants</h2>

      <div class="space-y-4">
        <div
          v-for="(v, i) in variants"
          :key="i"
          class="flex gap-2 items-center"
        >
          <!-- Variant Image -->
          <div class="w-60 h-full">
            <ImgUpload v-model="v.image" class="h-30"/>
          </div>
          <div class="flex flex-col w-full gap-2">
            <div class="flex flex-row gap-2">
              <!-- Variant Type -->
              <Select
                v-model="v.variantType"
                @update:model-value="() => (v.attribute = null)"
               
              >
                <SelectTrigger
                  ><SelectValue placeholder="Select Variant Type"  class="min-w-40"
                /></SelectTrigger>
                <SelectContent>
                  <SelectItem
                    v-for="vt in variantTypes"
                    :key="vt.id"
                    :value="vt.name"
                    >{{ vt.name }}</SelectItem
                  >
                </SelectContent>
              </Select>

              <!-- Attribute -->
              <Select v-model="v.attribute">
                <SelectTrigger
                  ><SelectValue placeholder="Select Attribute" class="min-w-40"
                /></SelectTrigger>
                <SelectContent>
                  <SelectItem
                    v-for="attr in availableAttributes(i)"
                    :key="attr"
                    :value="attr"
                  >
                    {{ attr }}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div class="flex flex-ro gap-2">
              <!-- SKU -->
              <Input v-model="v.sku" placeholder="SKU" />

              <!-- Price -->
              <Input v-model="v.price" type="number" placeholder="Price" />

              <!-- Stock -->
              <Input v-model="v.stock" type="number" placeholder="Stock" />
            </div>
          </div>
          <div class="flex gap-2 flex-col">
            <!-- Remove Variant -->
            <Button variant="destructive" size="lg"  class="w-full" @click="removeVariant(i)"
              >Remove</Button
            >
            <Button variant="outline" size="lg" class="w-full" @click="addVariant"
              >Add Variant</Button
            >
          </div>
        </div>
      </div>
    </Card>

    <!-- Live Variant Preview -->
    <Card class="p-6">
      <h2 class="text-lg font-semibold mb-2">Details Description</h2>
        <Editor/>
    </Card>
    <!-- Product Info -->
    <Card class="p-6 space-y-2">
      <h2 class="text-lg font-semibold">Meta Data</h2>
      <div class="grid gap-4">
        <!-- Name -->
        <div class="grid gap-1.5">
          <Label>Meta Title</Label>
          <Input v-model="productName" placeholder="Enter product name" />
        </div>

        <!-- Description -->
        <div class="grid gap-1.5">
          <Label>Meta Description</Label>
          <Textarea
            v-model="description"
            placeholder="Enter product description"
          />
        </div>
      </div>
    </Card>
    <!-- Actions -->
    <div class="flex justify-end gap-2">
      <Button variant="outline">Cancel</Button>
      <Button @click="saveProduct">Save Product</Button>
    </div>
  </div>
</template>
