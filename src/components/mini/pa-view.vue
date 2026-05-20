<template>
  <view :style="style" :class="customClass" @click="$emit('click', $event)">
    <slot />
  </view>
</template>

<script setup>
defineProps({
  style: { type: Object, default: () => ({}) },
  customClass: { type: String, default: '' },
})

defineEmits(['click'])
</script>
