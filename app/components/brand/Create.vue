<script setup lang="ts">
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
const isActive = ref(true);

function toggleStatus() {
  isActive.value = !isActive.value;
}
</script>

<template>
  <Dialog>
    <form>
      <DialogTrigger as-child>
        <Button variant="outline"> Create New Brand </Button>
      </DialogTrigger>
      <DialogContent class="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Add Brand</DialogTitle>
          <DialogDescription>
            Enter New Brand Detials here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div class="grid gap-4">
          <div class="grid gap-3">
            <Label for="name">Name</Label>
            <Input id="name" name="name" placeholder="Brand Name" />
          </div>
          <div class="grid gap-3">
            <Label for="desc">Description</Label>
            <Textarea
              id="desc"
              name="desc"
              placeholder="More about brand..."
            />
          </div>
          <ImgUpload class="h-60"/>
        </div>
        <DialogFooter>
          <div class="w-full flex justify-between gap-2">
            <div>
              <!-- Toggle -->
              <Toggle
                :pressed="isActive"
                @click="toggleStatus"
                :aria-label="isActive ? 'Active' : 'Inactive'"
                 :class="isActive ? 'bg-red-600/10 text-red-600' : ''"
              >
                {{ isActive ? "Inactive" : "Active" }}
              </Toggle>
            </div>
            <div class="flex gap-2 items-center">
              <DialogClose as-child>
                <Button variant="outline"> Cancel </Button>
              </DialogClose>
              <Button type="submit"> Save </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </form>
  </Dialog>
</template>
