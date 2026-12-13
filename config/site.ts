export const siteConfig = {
  name: 'Neoverse Slides',
  locale: 'zh-CN',
  description: '收录技术分享与项目介绍的演示文稿。',
  icp: '辽ICP备2025069492号-1',
  paths: {
    home: '/',
    library: '/slides',
  },
} as const

export function getSiteUrl(input: string | undefined): string {
  return input?.trim().replace(/\/+$/, '') || 'https://slides.shenshijun.space'
}
