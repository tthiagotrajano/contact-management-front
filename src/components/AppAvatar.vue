<template>
  <div class="app-avatar">
    <span>{{ initials }}</span>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  name: {
    type: String,
    default: ""
  }
});

const initials = computed(() => {
  const n = props.name?.trim();
  return n ? n[0].toUpperCase() : "?";
});
</script>


<style lang="scss" scoped>
.app-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #4f46e5;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 14px;
}
</style>
