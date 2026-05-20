/**
 * 组件注册表 — 管理组件类型与组件的映射
 */
import { componentMap } from './mini/index'

/** 组件元信息 */
const componentMeta = {
  'pa-text': {
    name: '文本',
    category: '基础',
    props: {
      text: { type: 'string', default: '文本', label: '内容' },
    },
  },
  'pa-view': {
    name: '容器',
    category: '布局',
    props: {
      customClass: { type: 'string', default: '', label: '自定义类名' },
    },
  },
  'pa-image': {
    name: '图片',
    category: '媒体',
    props: {
      src: { type: 'string', default: '', label: '图片地址' },
      mode: {
        type: 'select',
        default: 'scaleToFill',
        label: '裁剪模式',
        options: [
          'scaleToFill', 'aspectFit', 'aspectFill',
          'widthFix', 'heightFix', 'top', 'bottom',
          'center', 'left', 'right',
        ],
      },
    },
  },
  'pa-button': {
    name: '按钮',
    category: '基础',
    props: {
      text: { type: 'string', default: '按钮', label: '文字' },
      type: {
        type: 'select', default: 'default', label: '类型',
        options: ['default', 'primary', 'warn'],
      },
      size: {
        type: 'select', default: 'medium', label: '尺寸',
        options: ['small', 'medium', 'large'],
      },
      plain: { type: 'boolean', default: false, label: '朴素' },
      disabled: { type: 'boolean', default: false, label: '禁用' },
    },
  },
  'pa-row': {
    name: '行',
    category: '布局',
    props: {
      justify: {
        type: 'select', default: 'flex-start', label: '主轴对齐',
        options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around'],
      },
      align: {
        type: 'select', default: 'stretch', label: '交叉轴对齐',
        options: ['flex-start', 'center', 'flex-end', 'stretch'],
      },
      gutter: { type: 'number', default: 0, label: '间距(rpx)' },
    },
  },
  'pa-col': {
    name: '列',
    category: '布局',
    props: {
      span: { type: 'number', default: 12, label: '占位列数(1-24)' },
      offset: { type: 'number', default: 0, label: '偏移列数' },
    },
  },
  'pa-badge': {
    name: '徽标',
    category: '数据',
    props: {
      text: { type: 'string', default: '新', label: '文字' },
      type: {
        type: 'select', default: 'danger', label: '类型',
        options: ['danger', 'warning', 'success', 'info', 'primary'],
      },
      size: {
        type: 'select', default: 'small', label: '尺寸',
        options: ['small', 'medium', 'large'],
      },
    },
  },
  'pa-empty': {
    name: '空状态',
    category: '数据',
    props: {
      description: { type: 'string', default: '', label: '描述文字' },
      image: { type: 'string', default: '', label: '图片地址' },
    },
  },
}

/** 根据组件类型获取组件定义 */
export function getComponent(type) {
  return componentMap[type] || null
}

/** 获取所有已注册的组件类型 */
export function getRegisteredTypes() {
  return Object.keys(componentMap)
}

/** 获取组件元信息 */
export function getComponentMeta(type) {
  return componentMeta[type] || null
}

/** 获取某个分类下的组件列表 */
export function getComponentsByCategory(category) {
  return Object.entries(componentMeta)
    .filter(([, meta]) => meta.category === category)
    .map(([type, meta]) => ({ type, ...meta }))
}

/** 获取所有组件（含分类信息） */
export function getAllComponents() {
  return Object.entries(componentMeta).map(([type, meta]) => ({
    type,
    ...meta,
  }))
}
