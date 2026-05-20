/**
 * Mini 组件库入口 — 注册所有基础组件
 */
import PaText from './pa-text.vue'
import PaView from './pa-view.vue'
import PaImage from './pa-image.vue'
import PaButton from './pa-button.vue'
import PaRow from './pa-row.vue'
import PaCol from './pa-col.vue'
import PaBadge from './pa-badge.vue'
import PaEmpty from './pa-empty.vue'

export {
  PaText,
  PaView,
  PaImage,
  PaButton,
  PaRow,
  PaCol,
  PaBadge,
  PaEmpty,
}

/** 组件类型 → 组件映射表 */
export const componentMap = {
  'pa-text': PaText,
  'pa-view': PaView,
  'pa-image': PaImage,
  'pa-button': PaButton,
  'pa-row': PaRow,
  'pa-col': PaCol,
  'pa-badge': PaBadge,
  'pa-empty': PaEmpty,
}
