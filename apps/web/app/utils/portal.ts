import { siteConfig } from '../../../../config/site'

export { siteConfig }

export const portalCopy = {
  nav: {
    label: '主导航',
    switch: '切换页面',
    brandCompact: 'Slides',
    home: '首页',
    library: '演示文稿',
    theme: '站点配色',
    themeOptions: { system: '跟随系统', light: '浅色', dark: '深色' },
  },
  home: {
    eyebrow: '技术分享与项目演示',
    features: '文稿说明',
    browse: '浏览演示文稿',
    facts: [
      {
        title: '一处维护',
        description: '每套文稿一个目录，frontmatter 是标题、日期与资源的唯一来源。',
      },
      {
        title: '独立放映',
        description: '详情页内嵌预览，也可以直接全屏放映或打开讲者视图。',
      },
      {
        title: '可导出',
        description: '需要时生成首屏封面、PDF 与 PPTX，与页面共用同一份文稿。',
      },
    ],
  },
  footer: {
    note: '技术分享的演示文稿与回看资料。',
    credit: 'Shenshijun',
    beian: '工业和信息化部政务服务平台',
  },
  library: {
    search: '搜索演示文稿',
    placeholder: '标题、简介、作者或标签',
    filters: '筛选',
    category: '分类',
    language: '语言',
    series: '系列',
    sort: '排序',
    allCategories: '全部分类',
    allLanguages: '全部语言',
    allSeries: '全部系列',
    newest: '最新发布',
    oldest: '最早发布',
    title: '按标题',
    tags: '标签',
    clear: '清除筛选',
    noMatches: '没有符合条件的文稿',
    noSlides: '还没有发布演示文稿',
    results: (count: number) => `${count} 份文稿`,
  },
  detail: {
    back: '返回演示文稿',
    notFound: '未找到演示文稿',
    info: '文稿信息',
    author: '作者',
    date: '发布日期',
    pageCount: '页数',
    resources: '文稿资源',
    preview: '演示预览',
    present: '开始放映',
    export: '导出',
    newTab: '在新标签页打开',
    reload: '重新加载',
    fullscreen: '全屏',
    fullscreenError: '无法进入全屏，请直接打开放映。',
    loading: '正在加载演示…',
    loadError: '未能加载预览，请重新加载或直接打开放映。',
    source: '源文件',
  },
} as const

export const portalCoverKey = 'portal-cover'
export const libraryOriginKey = 'library-origin'

const dateFormat = new Intl.DateTimeFormat(siteConfig.locale, {
  dateStyle: 'medium',
  timeZone: 'UTC',
})
const languageNames = new Intl.DisplayNames([siteConfig.locale], { type: 'language' })

export function formatDeckDate(date: string) {
  return dateFormat.format(new Date(date))
}

export function formatDeckLanguage(language: string) {
  return languageNames.of(language) ?? language
}
