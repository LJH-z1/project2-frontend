import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { newsApi, type NewsItem as ApiNewsItem } from '../api/api'

export interface NewsItem {
  id: number
  topic: string
  shortDetail: string
  detail: string
  status: 'fake' | 'real'
  reporter: string
  time: string
  imgUrl: string
  category: string
  statusText?: string
  statusClass?: string
}

// 转换API返回的新闻数据格式
function convertNewsItem(item: ApiNewsItem): NewsItem {
  return {
    ...item,
    statusText: item.status === 'fake' ? 'Fake News' : 'Real News',
    statusClass: item.status,
  }
}

export const useNewsStore = defineStore('news', () => {
  // 从后端API获取的新闻数据
  const allNews = ref<NewsItem[]>([])
  const categories = ref<string[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 初始化：加载所有新闻和分类
  async function loadNews() {
    loading.value = true
    error.value = null
    try {
      const response = await newsApi.getNews('all', 'all', 1, 1000) // 获取所有新闻
      allNews.value = response.data.map(convertNewsItem)
      
      // 加载分类
      categories.value = await newsApi.getCategories()
    } catch (err) {
      error.value = err instanceof Error ? err.message : '加载新闻失败'
      console.error('加载新闻失败:', err)
    } finally {
      loading.value = false
    }
  }

  // 加载分类列表
  async function loadCategories() {
    try {
      categories.value = await newsApi.getCategories()
    } catch (err) {
      console.error('加载分类失败:', err)
    }
  }

  // 根据投票结果更新新闻状态
  const voteResults = ref<Record<number, { fake: number, real: number }>>({})

  async function updateNewsStatus(newsId: number, fakeCount: number, realCount: number) {
    voteResults.value[newsId] = { fake: fakeCount, real: realCount }
    const news = allNews.value.find(n => n.id === newsId)
    if (news) {
      // 根据投票结果动态更新状态
      if (fakeCount > realCount) {
        news.status = 'fake'
        news.statusText = 'Fake News'
        news.statusClass = 'fake'
      } else if (realCount > fakeCount) {
        news.status = 'real'
        news.statusText = 'Real News'
        news.statusClass = 'real'
      }
    }
  }

  async function getNewsById(id: number): Promise<NewsItem | undefined> {
    // 先从本地缓存查找
    let news = allNews.value.find(n => n.id === id)
    
    // 如果本地没有，从API获取
    if (!news) {
      try {
        const apiNews = await newsApi.getNewsById(id)
        news = convertNewsItem(apiNews)
        // 添加到本地缓存
        const existingIndex = allNews.value.findIndex(n => n.id === id)
        if (existingIndex >= 0) {
          allNews.value[existingIndex] = news
        } else {
          allNews.value.push(news)
        }
      } catch (err) {
        console.error('获取新闻详情失败:', err)
        return undefined
      }
    }
    
    return news
  }

  function getFilteredNews(filterType: 'all' | 'fake' | 'real', category?: string) {
    let filtered = allNews.value
    
    // 按状态筛选
    if (filterType === 'fake') {
      filtered = filtered.filter(x => x.status === 'fake')
    } else if (filterType === 'real') {
      filtered = filtered.filter(x => x.status === 'real')
    }
    
    // 按分类筛选
    if (category && category !== 'all') {
      filtered = filtered.filter(x => x.category === category)
    }
    
    return filtered
  }

  // 获取所有分类
  function getAllCategories(): string[] {
    if (categories.value.length > 0) {
      return categories.value
    }
    // 如果API分类未加载，从本地新闻数据提取
    const localCategories = new Set(allNews.value.map(n => n.category))
    return Array.from(localCategories).sort()
  }

  // 初始化时加载数据
  loadNews()

  return {
    allNews: computed(() => allNews.value),
    categories: computed(() => categories.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    voteResults,
    updateNewsStatus,
    getNewsById,
    getFilteredNews,
    getAllCategories,
    loadNews,
    loadCategories
  }
})

