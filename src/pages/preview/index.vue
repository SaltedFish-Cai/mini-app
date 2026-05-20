<template>
  <view class="preview-page">
    <!-- 页面头部 -->
    <view class="preview-header" :style="{ backgroundColor: pageBg }">
      <text class="preview-title">{{ schema.page.navigationBarTitleText }}</text>
    </view>

    <!-- 渲染区域 -->
    <scroll-view class="preview-body" scroll-y :style="{ backgroundColor: pageBg }">
      <DynamicRenderer :node="schema.root" :schema="schema" mode="preview" />
    </scroll-view>

    <!-- 调试信息（仅 H5 开发环境显示） -->
    <!-- #ifdef H5 -->
    <view class="preview-debug" v-if="showDebug">
      <view class="debug-header" @click="showDebug = !showDebug">
        <text>📋 Schema JSON (点击隐藏)</text>
      </view>
      <scroll-view scroll-y class="debug-json">
        <text class="debug-text">{{ JSON.stringify(schema, null, 2) }}</text>
      </scroll-view>
    </view>
    <view v-else class="debug-toggle" @click="showDebug = !showDebug">
      <text>📋 显示 JSON</text>
    </view>
    <!-- #endif -->
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import DynamicRenderer from '../../components/dynamic-renderer'
import { demoPage } from '../../schema/demo'

const schema = ref(demoPage)
const showDebug = ref(false)

const pageBg = computed(() => schema.value.page.backgroundColor || '#ffffff')

// 实际应用中，schema 应该通过：
// 1. URL 参数传递（小程序）: onLoad(query) { schema.value = JSON.parse(query.schema) }
// 2. 从 API 加载: onLoad(query) { fetchSchema(query.id) }
// 3. 本地存储: onLoad() { schema.value = uni.getStorageSync('page_schema') }
</script>

<style>
page {
  background-color: #ffffff;
}

.preview-page {
  min-height: 100vh;
}

.preview-header {
  padding: 20rpx 30rpx;
  text-align: center;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.preview-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.preview-body {
  min-height: calc(100vh - 100rpx);
}

/* #ifdef H5 */
.preview-debug {
  border-top: 2rpx solid #e8e8e8;
}

.debug-header {
  padding: 16rpx 24rpx;
  background: #f5f5f5;
  font-size: 24rpx;
  cursor: pointer;
}

.debug-json {
  max-height: 600rpx;
  padding: 20rpx 24rpx;
  background: #1e1e1e;
}

.debug-text {
  font-family: monospace;
  font-size: 20rpx;
  color: #d4d4d4;
  white-space: pre;
  word-wrap: break-word;
}

.debug-toggle {
  padding: 16rpx 24rpx;
  background: #f5f5f5;
  text-align: center;
  font-size: 24rpx;
  cursor: pointer;
  border-top: 2rpx solid #e8e8e8;
}
/* #endif */
</style>
