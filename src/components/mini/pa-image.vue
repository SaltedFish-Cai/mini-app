<template>
  <image
    :src="src"
    :style="style"
    :mode="mode"
    :lazy-load="lazyLoad"
    @click="$emit('click', $event)"
    @error="$emit('error', $event)"
    @load="$emit('load', $event)"
  />
</template>

<script setup>
defineProps({
  src: { type: String, default: '' },
  mode: { type: String, default: 'scaleToFill' },
  lazyLoad: { type: Boolean, default: false },
  style: { type: Object, default: () => ({}) },
})

defineEmits(['click', 'error', 'load'])
</script>
