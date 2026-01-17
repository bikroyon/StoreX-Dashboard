<script setup lang="ts"></script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline" size="sm" class="ml-auto hidden h-10 lg:flex">
        <Icon name="i-radix-icons-mixer-horizontal" class="mr-2 h-4 w-4" />
        View
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-[150px]">
      <DropdownMenuLabel>Filter By</DropdownMenuLabel>
      <DropdownMenuSeparator />

      <DropdownMenuItem> Async </DropdownMenuItem>
      <DropdownMenuItem> Desync </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
