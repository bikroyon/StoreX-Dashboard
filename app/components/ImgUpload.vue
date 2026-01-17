<script setup lang="ts">
defineProps({
  label: {
    type: String,
  },
  class: String,
});

const preview = ref<string | null>(null);
const fileInput = ref<HTMLInputElement | null>(null);

function handleFile(file: File) {
  if (!file.type.startsWith("image/")) return;
  preview.value = URL.createObjectURL(file);
}

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (file) handleFile(file);
}

function onDrop(e: DragEvent) {
  e.preventDefault();
  const file = e.dataTransfer?.files[0];
  if (file) handleFile(file);
}

function openFilePicker() {
  fileInput.value?.click();
}
</script>

<template>
  <div class="w-full space-y-2" :class="class">
    <Label v-if="label">{{ label }}</Label>

    <!-- Upload Area -->
    <div
      class="relative w-full h-full border-2 border-dotted rounded-xl flex items-center justify-center cursor-pointer transition hover:border-primary/30 bg-stone/30 overflow-hidden"
      @click="openFilePicker"
      @dragover.prevent
      @drop="onDrop"
    >
      <!-- Preview -->
      <img
        v-if="preview"
        :src="preview"
        class="absolute inset-0 w-full h-full object-cover"
        alt="Preview"
      />

      <!-- Placeholder -->
      <div
        v-else
        class="flex flex-col items-center justify-center text-muted-foreground text-sm"
      >
        <Icon name="i-lucide-image" class="w-8 h-8 mb-2" />
        <p class="font-medium">Drag & drop image here</p>
        <p class="text-xs">or click to upload</p>
      </div>

      <!-- Hidden input -->
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="onFileChange"
      />
    </div>
  </div>
</template>
