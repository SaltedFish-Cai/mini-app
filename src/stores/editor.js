/**
 * 编辑器状态管理 — 使用 Vue reactive
 */
import { reactive, computed } from 'vue'
import { createEmptyPage, generateId } from '../schema/types'

/** 编辑器面板 */
export const Panel = {
  NONE: 'none',
  COMPONENTS: 'components',
  PROPS: 'props',
  JSON: 'json',
}

const state = reactive({
  schema: createEmptyPage('新页面'),
  selectedNodeId: null,
  activePanel: Panel.COMPONENTS,
  dirty: false,
})

/** 当前选中的节点 */
export const selectedNode = computed(() => {
  if (!state.selectedNodeId) return null
  return findNode(state.schema.root, state.selectedNodeId)
})

/** 编辑器状态 */
export const editorState = state

/** 递归查找节点 */
function findNode(node, id) {
  if (node.id === id) return node
  if (!node.children) return null
  for (const child of node.children) {
    const found = findNode(child, id)
    if (found) return found
  }
  return null
}

/** 递归查找父节点 */
function findParent(root, childId) {
  if (!root.children) return null
  for (const child of root.children) {
    if (child.id === childId) return root
    const found = findParent(child, childId)
    if (found) return found
  }
  return null
}

/** 设置编辑器 schema */
export function setSchema(schema) {
  state.schema = schema
  state.dirty = true
}

/** 选中节点 */
export function selectNode(nodeId) {
  state.selectedNodeId = nodeId
  state.activePanel = Panel.PROPS
}

/** 取消选中 */
export function deselectNode() {
  state.selectedNodeId = null
}

/** 添加组件到根节点 */
export function addComponent(type) {
  const node = {
    id: generateId(),
    type,
    style: { marginTop: '10rpx' },
  }
  state.schema.root.children.push(node)
  state.selectedNodeId = node.id
  state.activePanel = Panel.PROPS
  state.dirty = true
}

/** 添加子组件 */
export function addChild(parentId, type) {
  const parent = findNode(state.schema.root, parentId)
  if (!parent) return
  if (!parent.children) parent.children = []
  const node = {
    id: generateId(),
    type,
    style: {},
  }
  parent.children.push(node)
  state.selectedNodeId = node.id
  state.activePanel = Panel.PROPS
  state.dirty = true
}

/** 更新节点属性 */
export function updateNodeProps(nodeId, props) {
  const node = findNode(state.schema.root, nodeId)
  if (!node) return
  if (!node.props) node.props = {}
  Object.assign(node.props, props)
  state.dirty = true
}

/** 更新节点样式 */
export function updateNodeStyle(nodeId, style) {
  const node = findNode(state.schema.root, nodeId)
  if (!node) return
  if (!node.style) node.style = {}
  Object.assign(node.style, style)
  state.dirty = true
}

/** 删除节点 */
export function removeNode(nodeId) {
  if (nodeId === 'root') return
  const parent = findParent(state.schema.root, nodeId)
  if (!parent || !parent.children) return
  const idx = parent.children.findIndex((c) => c.id === nodeId)
  if (idx !== -1) {
    parent.children.splice(idx, 1)
    if (state.selectedNodeId === nodeId) {
      state.selectedNodeId = null
    }
    state.dirty = true
  }
}

/** 移动节点顺序 */
export function moveNode(nodeId, direction) {
  const parent = findParent(state.schema.root, nodeId)
  if (!parent || !parent.children) return
  const idx = parent.children.findIndex((c) => c.id === nodeId)
  if (idx === -1) return
  const newIdx = idx + direction
  if (newIdx < 0 || newIdx >= parent.children.length) return
  const [item] = parent.children.splice(idx, 1)
  parent.children.splice(newIdx, 0, item)
  state.dirty = true
}

/** 切换面板 */
export function togglePanel(panel) {
  state.activePanel = state.activePanel === panel ? Panel.NONE : panel
}

/** 导出 schema JSON */
export function exportSchema() {
  return JSON.stringify(state.schema, null, 2)
}

/** 从 JSON 导入 schema */
export function importSchema(jsonStr) {
  try {
    const schema = JSON.parse(jsonStr)
    if (!schema.version || !schema.page || !schema.root) {
      throw new Error('无效的 Schema 格式')
    }
    state.schema = schema
    state.selectedNodeId = null
    state.dirty = false
    return true
  } catch (e) {
    console.error('导入失败:', e)
    return false
  }
}
