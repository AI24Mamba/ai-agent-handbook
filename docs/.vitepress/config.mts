import { defineConfig } from 'vitepress'
import sidebar from './sidebar.mts'

// GitHub Pages 项目站点的 base 会自动取仓库名；用户站点可设 BASE_URL='/' 覆盖
const base = process.env.BASE_URL || '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI Agent 技术手册',
  description: '从日常开发实践沉淀的中文 AI Agent 知识手册',
  base,
  lastUpdated: true,
  cleanUrls: true,
  markdown: {
    lineNumbers: true,
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '序言', link: '/guide/' },
      { text: '基础', link: '/01-basics/' },
      { text: 'AI 概念', link: '/02-ai-concepts/' },
      { text: 'Agent 架构', link: '/03-agent-architecture/' },
      { text: '代码模式', link: '/04-code-patterns/' },
      { text: '避坑', link: '/05-troubleshooting/' },
      { text: '术语表', link: '/08-glossary/' },
    ],
    sidebar,
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/AI24Mamba/ai-agent-handbook' },
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdatedText: '最后更新',
    darkModeSwitchLabel: '主题',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
  },
})
