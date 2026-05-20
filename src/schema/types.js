/**
 * Page Schema 协议类型定义
 *
 * 描述页面结构的 JSON 协议，用于编辑器 → 渲染器之间的数据交换。
 * 编辑器产出符合此协议的数据，渲染器（H5 / 小程序）消费并渲染。
 *
 * @typedef {Object} EventAction
 * @property {'navigate' | 'navigateBack' | 'switchTab' | 'reLaunch' | 'callFunction'} type
 * @property {Object<string,any>} [payload]
 *
 * @typedef {Object} SchemaNode
 * @property {string} id        - 唯一标识
 * @property {string} type      - 组件类型名（对应注册表）
 * @property {Object<string,any>} [props]    - 组件属性
 * @property {Object<string,string>} [style]  - 内联样式
 * @property {Object<string,EventAction>} [events] - 事件映射
 * @property {SchemaNode[]} [children] - 子节点
 *
 * @typedef {Object} PageConfig
 * @property {string} title
 * @property {string} [description]
 * @property {string} [backgroundColor]
 * @property {string} [navigationBarTitleText]
 *
 * @typedef {Object} PageSchema
 * @property {string} version
 * @property {PageConfig} page
 * @property {SchemaNode} root
 */

export const SCHEMA_VERSION = '1.0'

/** 创建空页面协议 */
export function createEmptyPage(title = '未命名页面') {
  return {
    version: SCHEMA_VERSION,
    page: {
      title,
      backgroundColor: '#ffffff',
      navigationBarTitleText: title,
    },
    root: {
      id: 'root',
      type: 'pa-view',
      style: { minHeight: '100vh', padding: '20rpx' },
      children: [],
    },
  }
}

/** 生成短 ID */
export function generateId() {
  return `node_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}
