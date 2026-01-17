<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";

// ---------------- DATA ----------------
const variations = ref([
  { id: 1, name: "Size", status: true },
  { id: 2, name: "Color", status: true },
]);

const attributesMap = ref({
  1: [
    { id: 11, name: "S", image: null, status: true },
    { id: 12, name: "M", image: null, status: true },
    { id: 13, name: "XL", image: null, status: false },
  ],
  2: [
    { id: 21, name: "Red", image: null, status: true },
    { id: 22, name: "Blue", image: null, status: true },
  ],
});

// ---------------- STATE ----------------
const selectedVariation = ref<any>(null);

const showVariationModal = ref(false);
const showAttributeModal = ref(false);
const isEdit = ref(false);

// Forms
const variationForm = ref({ id: null, name: "", status: true });
const attributeForm = ref({ id: null, name: "", image: null, status: true });

// ---------------- METHODS ----------------
function selectVariation(v: any) {
  selectedVariation.value = v;
}

function openAddVariation() {
  isEdit.value = false;
  variationForm.value = { id: null, name: "", status: true };
  showVariationModal.value = true;
}

function editVariation(v: any) {
  isEdit.value = true;
  variationForm.value = { ...v };
  showVariationModal.value = true;
}

function saveVariation() {
  if (isEdit.value) {
    const i = variations.value.findIndex(
      (v) => v.id === variationForm.value.id
    );
    variations.value[i] = { ...variationForm.value };
  } else {
    variations.value.push({
      id: Date.now(),
      ...variationForm.value,
    });
  }
  showVariationModal.value = false;
}

function openAddAttribute() {
  isEdit.value = false;
  attributeForm.value = { id: null, name: "", image: null, status: true };
  showAttributeModal.value = true;
}

function editAttribute(attr: any) {
  isEdit.value = true;
  attributeForm.value = { ...attr };
  showAttributeModal.value = true;
}

function saveAttribute() {
  const vid = selectedVariation.value.id;
  if (!attributesMap.value[vid]) attributesMap.value[vid] = [];

  if (isEdit.value) {
    const i = attributesMap.value[vid].findIndex(
      (a) => a.id === attributeForm.value.id
    );
    attributesMap.value[vid][i] = { ...attributeForm.value };
  } else {
    attributesMap.value[vid].push({
      id: Date.now(),
      ...attributeForm.value,
    });
  }
  showAttributeModal.value = false;
}
</script>

<template>
  <div class="grid grid-cols-3 gap-4">
    <!-- VARIATIONS -->
    <Card class="p-4 col-span-1 h-fit">
      <div class="flex justify-between">
        <h3 class="font-semibold">Variations</h3>
        <Button size="sm" @click="openAddVariation">Add</Button>
      </div>

      <div class="space-y-2">
        <div
          v-for="v in variations"
          :key="v.id"
          class="flex justify-between p-2 items-center rounded-md hover:bg-stone-500/20 cursor-pointer"
          @click="selectVariation(v)"
        >
          <span>{{ v.name }}</span>
          <Button size="icon" variant="ghost" @click.stop="editVariation(v)"
            ><Icon name="material-symbols:edit-square-outline-rounded"
          /></Button>
        </div>
      </div>
    </Card>

    <!-- ATTRIBUTES -->
    <Card class="p-4 col-span-2 h-fit">
      <div class="flex justify-between mb-4">
        <h3 class="font-semibold">
          Attributes — {{ selectedVariation?.name || "Select Variation" }}
        </h3>
        <Button
          size="sm"
          :disabled="!selectedVariation"
          @click="openAddAttribute"
        >
          Add Attribute
        </Button>
      </div>

      <div v-if="selectedVariation" class="space-y-2">
        <div
          v-for="attr in attributesMap[selectedVariation.id]"
          :key="attr.id"
          class="flex justify-between items-center border p-2 rounded-md"
        >
          <div class="flex items-center gap-2">
            <img
              v-if="attr.image"
              :src="attr.image"
              class="w-8 h-8 rounded object-cover"
            />
            <span>{{ attr.name }}</span>
          </div>

          <Button size="icon" variant="ghost" @click="editAttribute(attr)">
            <Icon name="material-symbols:edit-square-outline-rounded" />
          </Button>
        </div>
      </div>

      <div
        v-else
        class="text-sm text-muted-foreground flex justify-center items-center h-full"
      >
        <p>Select or Create a variation to manage attributes</p>
      </div>
    </Card>

    <!-- VARIATION MODAL -->
    <Dialog v-model:open="showVariationModal">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{{ isEdit ? "Edit" : "Add" }} Variation</DialogTitle>
        </DialogHeader>
        <Label for="name">Name</Label>
        <Input
          name="name"
          v-model="variationForm.name"
          placeholder="Variation name"
        />
        <Label for="note">Note</Label>
        <Textarea
          name="note"
          v-model="variationForm.description"
          placeholder="Special Note"
        />

        <DialogFooter>
          <div class="flex justify-between w-full">
            <Toggle v-model:pressed="variationForm.status">
              {{ variationForm.status ? "Active" : "Inactive" }}
            </Toggle>
            <div class="space-x-2">
              <DialogClose as-child>
                <Button variant="outline"> Cancel </Button>
              </DialogClose>
              <Button @click="saveVariation">Save</Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- ATTRIBUTE MODAL -->
    <Dialog v-model:open="showAttributeModal">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{{ isEdit ? "Edit" : "Add" }} Attribute</DialogTitle>
        </DialogHeader>

        <Input v-model="attributeForm.name" placeholder="Attribute name" />
        <Textarea
          v-model="attributeForm.description"
          placeholder="Special Note"
        />

        <DialogFooter>
          <div class="flex justify-between w-full">
            <Toggle v-model:pressed="attributeForm.status">
              {{ attributeForm.status ? "Active" : "Inactive" }}
            </Toggle>
            <div class="space-x-2">
              <DialogClose as-child>
                <Button variant="outline"> Cancel </Button>
              </DialogClose>
              <Button @click="saveAttribute">Save</Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
