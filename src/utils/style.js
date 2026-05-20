/**
 * 样式工具 — 合并样式、rpx 转换等
 */

/** 合并多个样式对象，后者覆盖前者 */
export function mergeStyles(...styles) {
  return Object.assign({}, ...styles.filter(Boolean))
}

/** 将驼峰 CSS 属性名转为连字符形式 */
export function camelToDash(str) {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase()
}

/** 将样式对象转为内联样式字符串 */
export function styleToString(style) {
  if (!style) return ''
  return Object.entries(style)
    .map(([key, val]) => `${camelToDash(key)}: ${val}`)
    .join('; ')
}
