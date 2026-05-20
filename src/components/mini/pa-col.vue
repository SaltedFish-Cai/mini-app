<template>
  <view :style="colStyle">
    <slot />
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  span: { type: Number, default: 24 },
  offset: { type: Number, default: 0 },
  flex: { type: [Number, String], default: undefined },
  style: { type: Object, default: () => ({}) },
})

const colStyle = computed(() => ({
  flex: props.flex != null ? props.flex : `${props.span / 24 * 100}%`,
  marginLeft: props.offset ? `${props.offset / 24 * 100}%` : undefined,
  boxSizing: 'border-box',
  ...props.style,
}))
</script>
