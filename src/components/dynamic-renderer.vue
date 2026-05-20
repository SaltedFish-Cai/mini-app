<template>
  <component
    :is="componentDef"
    v-bind="node.props"
    :style="node.style || {}"
    @click="handleEvent('click', $event)"
  >
    <DynamicRenderer
      v-for="child in node.children || []"
      :key="child.id"
      :node="child"
      :schema="schema"
      :mode="mode"
    />
  </component>
</template>

<script setup>
import { computed } from 'vue'
import { getComponent } from './registry'

const props = defineProps({
  node: { type: Object, required: true },
  schema: { type: Object, default: null },
  mode: { type: String, default: 'preview' }, // 'editor' | 'preview'
})

const componentDef = computed(() => getComponent(props.node.type))

function handleEvent(eventName, event) {
  if (props.mode === 'editor') {
    // 编辑模式下不执行跳转，交给编辑器处理
    return
  }
  const eventConfig = props.node.events?.[eventName]
  if (!eventConfig) return

  switch (eventConfig.type) {
    case 'navigate':
      uni.navigateTo({ url: eventConfig.payload?.url })
      break
    case 'navigateBack':
      uni.navigateBack({ delta: eventConfig.payload?.delta || 1 })
      break
    case 'switchTab':
      uni.switchTab({ url: eventConfig.payload?.url })
      break
    case 'reLaunch':
      uni.reLaunch({ url: eventConfig.payload?.url })
      break
  }
}
</script>
