<template>
  <button
    :style="style"
    :type="nativeType"
    :size="mapSize"
    :plain="plain"
    :disabled="disabled"
    :loading="loading"
    @click="$emit('click', $event)"
  >
    {{ text }}
  </button>
</template>

<script setup>
const props = defineProps({
  text: { type: String, default: '' },
  type: { type: String, default: 'default' },
  size: { type: String, default: 'medium' },
  plain: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  style: { type: Object, default: () => ({}) },
})

defineEmits(['click'])

const typeMap = { primary: 'primary', default: 'default', warn: 'warn' }
const sizeMap = { small: 'mini', medium: 'default', large: 'default' }
const nativeType = typeMap[props.type] || 'default'
const mapSize = sizeMap[props.size] || 'default'
</script>
