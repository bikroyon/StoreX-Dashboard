<script setup lang="ts">
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline" size="sm" class="ml-auto hidden h-10 lg:flex">
        <Icon
          name="material-symbols:file-export-outline-rounded"
          class="mr-2 h-4 w-4"
        />
        Export
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-[150px]">
      <DropdownMenuLabel>Export as</DropdownMenuLabel>
      <DropdownMenuSeparator />

      <DropdownMenuItem class="capitalize" :checked="true">
        <Icon name="i-radix-icons-mixer-horizontal" class="mr-2 h-4 w-4" />
        Excel
      </DropdownMenuItem>
      <DropdownMenuItem class="capitalize" :checked="true">
        <Icon name="i-radix-icons-mixer-horizontal" class="mr-2 h-4 w-4" />
        PDF
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
