<template>
  <view :style="rowStyle">
    <slot />
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  gutter: { type: Number, default: 0 },
  justify: { type: String, default: 'flex-start' },
  align: { type: String, default: 'stretch' },
  wrap: { type: Boolean, default: true },
  style: { type: Object, default: () => ({}) },
})

const rowStyle = computed(() => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: props.justify,
  alignItems: props.align,
  flexWrap: props.wrap ? 'wrap' : 'nowrap',
  gap: props.gutter ? `${props.gutter}rpx` : undefined,
  ...props.style,
}))
</script>
