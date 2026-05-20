<template>
  <view :style="badgeStyle">
    <text :style="textStyle">{{ text }}</text>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, default: '' },
  type: { type: String, default: 'danger' },
  size: { type: String, default: 'small' },
  style: { type: Object, default: () => ({}) },
})

const colors = {
  danger: '#ee0a24',
  warning: '#ff976a',
  success: '#07c160',
  info: '#909399',
  primary: '#1989fa',
}

const sizeMap = {
  small: { padding: '0 12rpx', fontSize: '20rpx', height: '32rpx' },
  medium: { padding: '0 16rpx', fontSize: '24rpx', height: '40rpx' },
  large: { padding: '0 20rpx', fontSize: '28rpx', height: '48rpx' },
}

const badgeStyle = computed(() => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: colors[props.type] || colors.danger,
  color: '#ffffff',
  borderRadius: '32rpx',
  fontWeight: '500',
  ...(sizeMap[props.size] || sizeMap.small),
  ...props.style,
}))

const textStyle = computed(() => ({
  fontSize: badgeStyle.value.fontSize,
  color: '#ffffff',
  lineHeight: badgeStyle.value.height,
}))
</script>
