<script setup lang="ts">

</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button
        variant="ghost"
        class="h-8 w-8 flex p-0 data-[state=open]:bg-muted"
      >
        <Icon name="i-radix-icons-dots-horizontal" class="h-4 w-4" />
        <span class="sr-only">Open menu</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="">
      <DropdownMenuItem> <Icon name="material-symbols:edit-square-outline-rounded" /> Edit</DropdownMenuItem>
      <DropdownMenuItem> <Icon name="material-symbols:visibility-outline-rounded" />Details</DropdownMenuItem>
      <DropdownMenuItem> <Icon name="material-symbols:visibility-outline-rounded" />Preview</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <Icon name="material-symbols:delete-rounded" />
        Delete
        <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
