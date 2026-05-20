<template>
  <view :style="containerStyle">
    <image v-if="image" :src="image" :style="imageStyle" mode="aspectFit" />
    <text :style="textStyle">{{ description || '暂无数据' }}</text>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  style: { type: Object, default: () => ({}) },
})

const containerStyle = computed(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '60rpx 20rpx',
  ...props.style,
}))

const imageStyle = { width: '240rpx', height: '240rpx' }

const textStyle = computed(() => ({
  marginTop: '20rpx',
  fontSize: '28rpx',
  color: '#999',
}))
</script>
