/**
 * Demo 页面数据 — 用于测试渲染
 */
import { SCHEMA_VERSION } from './types'

export const demoPage = {
  version: SCHEMA_VERSION,
  page: {
    title: '欢迎页',
    backgroundColor: '#f5f7fa',
    navigationBarTitleText: 'Mini App Demo',
  },
  root: {
    id: 'root',
    type: 'pa-view',
    style: {
      minHeight: '100vh',
      padding: '30rpx',
      backgroundColor: '#f5f7fa',
    },
    children: [
      {
        id: 'welcome',
        type: 'pa-text',
        props: { text: '👋 欢迎使用 Mini App' },
        style: {
          fontSize: '48rpx',
          fontWeight: 'bold',
          textAlign: 'center',
          marginTop: '60rpx',
          color: '#2c3e50',
          display: 'block',
        },
      },
      {
        id: 'subtitle',
        type: 'pa-text',
        props: { text: '拖拽组件即可创建页面' },
        style: {
          fontSize: '28rpx',
          textAlign: 'center',
          marginTop: '20rpx',
          color: '#7f8c8d',
          display: 'block',
        },
      },
      {
        id: 'demo-image',
        type: 'pa-image',
        props: { src: '/static/logo.png', mode: 'aspectFit' },
        style: {
          width: '200rpx',
          height: '200rpx',
          marginTop: '60rpx',
          marginLeft: 'auto',
          marginRight: 'auto',
          borderRadius: '24rpx',
        },
      },
      {
        id: 'action-row',
        type: 'pa-row',
        style: { marginTop: '80rpx', justifyContent: 'center' },
        children: [
          {
            id: 'btn-primary',
            type: 'pa-button',
            props: { text: '主要操作', type: 'primary' },
            style: { margin: '10rpx', flex: 1 },
          },
          {
            id: 'btn-default',
            type: 'pa-button',
            props: { text: '次要操作', type: 'default' },
            style: { margin: '10rpx', flex: 1 },
          },
        ],
      },
      {
        id: 'info-card',
        type: 'pa-view',
        props: { customClass: 'card' },
        style: {
          marginTop: '40rpx',
          padding: '30rpx',
          backgroundColor: '#ffffff',
          borderRadius: '16rpx',
          boxShadow: '0 4rpx 12rpx rgba(0,0,0,0.06)',
        },
        children: [
          {
            id: 'card-title',
            type: 'pa-text',
            props: { text: '功能特性' },
            style: {
              fontSize: '32rpx',
              fontWeight: 'bold',
              color: '#2c3e50',
              display: 'block',
            },
          },
          {
            id: 'feature-list',
            type: 'pa-view',
            style: { marginTop: '20rpx' },
            children: [
              { id: 'f1', type: 'pa-text', props: { text: '✅ 可视化页面编辑' }, style: { fontSize: '26rpx', color: '#555', marginTop: '12rpx', display: 'block' } },
              { id: 'f2', type: 'pa-text', props: { text: '✅ 小程序实时预览' }, style: { fontSize: '26rpx', color: '#555', marginTop: '12rpx', display: 'block' } },
              { id: 'f3', type: 'pa-text', props: { text: '✅ 组件拖拽布局' }, style: { fontSize: '26rpx', color: '#555', marginTop: '12rpx', display: 'block' } },
            ],
          },
        ],
      },
      {
        id: 'badge-row',
        type: 'pa-row',
        style: { marginTop: '40rpx', justifyContent: 'center' },
        children: [
          {
            id: 'badge-new',
            type: 'pa-badge',
            props: { text: '新功能', type: 'danger' },
            style: { margin: '10rpx' },
          },
          {
            id: 'badge-hot',
            type: 'pa-badge',
            props: { text: '热门', type: 'warning' },
            style: { margin: '10rpx' },
          },
          {
            id: 'badge-info',
            type: 'pa-badge',
            props: { text: '信息', type: 'info' },
            style: { margin: '10rpx' },
          },
        ],
      },
    ],
  },
}
