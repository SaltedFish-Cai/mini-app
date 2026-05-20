<template>
  <view class="editor-layout">
    <!-- 顶部工具栏 -->
    <view class="editor-toolbar">
      <view class="toolbar-title">页面编辑器</view>
      <view class="toolbar-actions">
        <button size="mini" type="default" @click="handleNew">新建</button>
        <button size="mini" type="default" @click="handleExport">导出 JSON</button>
        <button size="mini" type="primary" @click="handlePreview">预览</button>
      </view>
    </view>

    <view class="editor-body">
      <!-- 左侧：组件面板 -->
      <view class="editor-sidebar">
        <view class="sidebar-header">组件库</view>
        <view v-for="comp in componentList" :key="comp.type" class="component-item" @click="addComponent(comp.type)">
          <text class="component-name">{{ comp.name }}</text>
          <text class="component-category">{{ comp.category }}</text>
        </view>
      </view>

      <!-- 中间：画布 -->
      <scroll-view class="editor-canvas" scroll-y>
        <view class="canvas-header">
          <text class="canvas-title">{{ schema.page.navigationBarTitleText }}</text>
        </view>
        <view class="canvas-content">
          <view
            v-for="(child, index) in schema.root.children"
            :key="child.id"
            :class="['canvas-node', { 'is-selected': selectedNodeId === child.id }]"
            @click="selectNode(child.id)"
          >
            <!-- 节点操作浮层 -->
            <view class="node-actions" v-if="selectedNodeId === child.id">
              <text class="action-btn" @click.stop="moveNode(child.id, -1)">↑</text>
              <text class="action-btn" @click.stop="moveNode(child.id, 1)">↓</text>
              <text class="action-btn action-btn--danger" @click.stop="removeNode(child.id)">✕</text>
            </view>
            <!-- 动态渲染 -->
            <DynamicRenderer :node="child" :schema="schema" mode="editor" />
          </view>

          <!-- 画布为空时的提示 -->
          <view v-if="schema.root.children.length === 0" class="canvas-empty">
            <PaEmpty description="点击左侧组件添加内容" />
          </view>
        </view>
      </scroll-view>

      <!-- 右侧：属性面板 -->
      <view class="editor-props">
        <view class="props-header">属性编辑</view>
        <view v-if="selectedNode" class="props-body">
          <view class="prop-section">
            <text class="prop-section-title">基本信息</text>
            <view class="prop-row">
              <text class="prop-label">组件类型</text>
              <text class="prop-value">{{ getComponentMeta(selectedNode.type)?.name || selectedNode.type }}</text>
            </view>
            <view class="prop-row">
              <text class="prop-label">组件 ID</text>
              <text class="prop-value prop-value--mono">{{ selectedNode.id }}</text>
            </view>
          </view>

          <view class="prop-section">
            <text class="prop-section-title">组件属性</text>
            <view v-for="(meta, key) in nodePropMetas" :key="key" class="prop-row">
              <text class="prop-label">{{ meta.label || key }}</text>
              <input
                v-if="meta.type === 'string' || !meta.type"
                class="prop-input"
                :value="selectedNode.props?.[key] ?? meta.default"
                @input="updateProp(key, $event.detail.value)"
              />
              <picker
                v-else-if="meta.type === 'select'"
                :value="currentSelectIndex(meta)"
                :range="meta.options"
                @change="updateProp(key, meta.options[$event.detail.value])"
              >
                <view class="prop-picker">{{ selectedNode.props?.[key] ?? meta.default }}</view>
              </picker>
              <switch
                v-else-if="meta.type === 'boolean'"
                :checked="selectedNode.props?.[key] ?? meta.default"
                @change="updateProp(key, $event.detail.value)"
              />
            </view>
          </view>

          <view class="prop-section">
            <text class="prop-section-title">样式</text>
            <view v-for="s in styleMetas" :key="s.key" class="prop-row">
              <text class="prop-label">{{ s.label }}</text>
              <input
                class="prop-input"
                :value="selectedNode.style?.[s.key] ?? ''"
                placeholder="不填则默认"
                @input="updateStyle(s.key, $event.detail.value)"
              />
            </view>
          </view>
        </view>
        <view v-else class="props-empty">
          <text>点击画布中的组件以编辑属性</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import DynamicRenderer from '../../components/dynamic-renderer'
import PaEmpty from '../../components/mini/pa-empty'
import { getAllComponents, getComponentMeta } from '../../components/registry'
import {
  editorState,
  selectedNode,
  selectNode,
  addComponent,
  moveNode,
  removeNode,
  updateNodeProps,
  updateNodeStyle,
  exportSchema,
  setSchema,
} from '../../stores/editor'
import { createEmptyPage } from '../../schema/types'
import { demoPage } from '../../schema/demo'

const schema = computed(() => editorState.schema)
const selectedNodeId = computed(() => editorState.selectedNodeId)
const componentList = getAllComponents()

const nodePropMetas = computed(() => {
  if (!selectedNode.value) return {}
  const meta = getComponentMeta(selectedNode.value.type)
  return meta?.props || {}
})

const styleMetas = [
  { key: 'marginTop', label: '上边距' },
  { key: 'marginBottom', label: '下边距' },
  { key: 'marginLeft', label: '左边距' },
  { key: 'marginRight', label: '右边距' },
  { key: 'padding', label: '内边距' },
  { key: 'fontSize', label: '字号' },
  { key: 'fontWeight', label: '字重' },
  { key: 'color', label: '文字颜色' },
  { key: 'backgroundColor', label: '背景色' },
  { key: 'textAlign', label: '文字对齐' },
  { key: 'width', label: '宽度' },
  { key: 'height', label: '高度' },
  { key: 'borderRadius', label: '圆角' },
]

function currentSelectIndex(meta) {
  const val = selectedNode.value?.props?.[meta.key] ?? meta.default
  return meta.options.indexOf(val)
}

function updateProp(key, value) {
  if (!selectedNode.value) return
  updateNodeProps(selectedNode.value.id, { [key]: value })
}

function updateStyle(key, value) {
  if (!selectedNode.value) return
  updateNodeStyle(selectedNode.value.id, { [key]: value })
}

// 为了调试方便，默认加载 demo 页面
setSchema(demoPage)

function handleNew() {
  setSchema(createEmptyPage())
}

function handleExport() {
  const json = exportSchema()
  // H5 端复制到剪贴板
  uni.setClipboardData({ data: json })
  uni.showToast({ title: '已复制到剪贴板', icon: 'success' })
}

function handlePreview() {
  uni.navigateTo({ url: '/pages/preview/index' })
}
</script>

<style>
page {
  height: 100%;
  overflow: hidden;
}

.editor-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f0f2f5;
}

/* 工具栏 */
.editor-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12rpx 24rpx;
  background-color: #fff;
  border-bottom: 1px solid #e8e8e8;
  z-index: 10;
}

.toolbar-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #1a1a1a;
}

.toolbar-actions {
  display: flex;
  gap: 16rpx;
}

/* 主体 */
.editor-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 左侧：组件面板 */
.editor-sidebar {
  width: 220rpx;
  background: #fff;
  border-right: 1px solid #e8e8e8;
  overflow-y: auto;
}

.sidebar-header {
  padding: 20rpx;
  font-size: 26rpx;
  font-weight: 600;
  color: #666;
  border-bottom: 1px solid #f0f0f0;
}

.component-item {
  display: flex;
  flex-direction: column;
  padding: 16rpx 20rpx;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
}

.component-item:active {
  background-color: #e6f7ff;
}

.component-name {
  font-size: 26rpx;
  color: #333;
}

.component-category {
  font-size: 20rpx;
  color: #999;
  margin-top: 4rpx;
}

/* 中间：画布 */
.editor-canvas {
  flex: 1;
  background: #f0f2f5;
}

.canvas-header {
  padding: 20rpx 30rpx;
  background: #fff;
  text-align: center;
  border-bottom: 1px solid #e8e8e8;
}

.canvas-title {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;
}

.canvas-content {
  max-width: 750rpx;
  margin: 20rpx auto;
  min-height: 1000rpx;
  background: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.canvas-node {
  position: relative;
  border: 2rpx solid transparent;
  border-radius: 4rpx;
  transition: border-color 0.2s;
  padding: 4rpx;
}

.canvas-node.is-selected {
  border-color: #1989fa;
  background: rgba(25, 137, 250, 0.03);
}

.node-actions {
  position: absolute;
  top: -36rpx;
  right: 0;
  display: flex;
  gap: 4rpx;
  z-index: 100;
  background: #1989fa;
  border-radius: 4rpx;
  padding: 2rpx;
}

.action-btn {
  padding: 4rpx 12rpx;
  color: #fff;
  font-size: 22rpx;
  cursor: pointer;
}

.action-btn--danger {
  background: #ee0a24;
  border-radius: 0 4rpx 4rpx 0;
}

.canvas-empty {
  padding: 100rpx 0;
}

/* 右侧：属性面板 */
.editor-props {
  width: 350rpx;
  background: #fff;
  border-left: 1px solid #e8e8e8;
  overflow-y: auto;
}

.props-header {
  padding: 20rpx;
  font-size: 26rpx;
  font-weight: 600;
  color: #666;
  border-bottom: 1px solid #f0f0f0;
}

.props-body {
  padding: 10rpx 0;
}

.props-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80rpx 20rpx;
  font-size: 24rpx;
  color: #999;
}

.prop-section {
  padding: 16rpx 20rpx;
  border-bottom: 1px solid #f5f5f5;
}

.prop-section-title {
  font-size: 22rpx;
  font-weight: 600;
  color: #999;
  display: block;
  margin-bottom: 12rpx;
}

.prop-row {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.prop-label {
  width: 100rpx;
  font-size: 24rpx;
  color: #666;
  flex-shrink: 0;
}

.prop-value {
  font-size: 24rpx;
  color: #333;
}

.prop-value--mono {
  font-family: monospace;
  font-size: 20rpx;
  color: #999;
}

.prop-input {
  flex: 1;
  height: 52rpx;
  border: 1px solid #ddd;
  border-radius: 4rpx;
  padding: 0 12rpx;
  font-size: 24rpx;
  background: #fff;
}

.prop-picker {
  flex: 1;
  height: 52rpx;
  border: 1px solid #ddd;
  border-radius: 4rpx;
  padding: 0 12rpx;
  font-size: 24rpx;
  line-height: 52rpx;
  color: #333;
}
</style>
