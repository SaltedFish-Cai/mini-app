<template>
  <text :style="computedStyle" @click="$emit('click', $event)">{{ text }}</text>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, default: '' },
  /** 从渲染器传入的 style */
  style: { type: Object, default: () => ({}) },
})

defineEmits(['click'])

const computedStyle = computed(() => {
  const s = { ...props.style }
  if (s.display === 'block') {
    // text 标签在 uni-app 中不支持 display:block，
    // 改用 view 行为：换行显示
  }
  return s
})
</script>
