<template>
  <LoadedComponent>
    <template #default>
      <slot v-if="false" name="named-slot" />
    </template>
  </LoadedComponent>
  <div>App content</div>
  <div :class="probe" />
</template>

<script setup>
import { defineAsyncComponent, onMounted, ref } from "vue";

const probe = ref("a");

const LoadedComponent = defineAsyncComponent(async () => {
  console.log("loading async component…");
  if (!import.meta.env.SSR) {
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
  const component = import("./LoadedComponent.vue");
  console.log("async component loaded");
  return component;
});

onMounted(() => {
  probe.value = "b";
});
</script>
