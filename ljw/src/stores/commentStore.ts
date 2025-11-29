import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { commentApi, type Comment } from '../api/api'

export type { Comment }

export const useCommentStore = defineStore('comment', () => {
  const comments = ref<Record<number, Comment[]>>({})
  const loading = ref<Record<number, boolean>>({})
  const error = ref<Record<number, string | null>>({})

  // 初始化评论数据（从后端API加载）
  async function initComments(newsId: number) {
    if (comments.value[newsId]) {
      return // 已经初始化过了
    }
    
    loading.value[newsId] = true
    error.value[newsId] = null
    
    try {
      const response = await commentApi.getComments(newsId, 1, 1000) // 获取所有评论
      comments.value[newsId] = response.data
    } catch (err) {
      error.value[newsId] = err instanceof Error ? err.message : '加载评论失败'
      console.error('加载评论失败:', err)
      comments.value[newsId] = [] // 失败时设置为空数组
    } finally {
      loading.value[newsId] = false
    }
  }

  // 获取某个新闻的评论列表
  function getComments(newsId: number): Comment[] {
    // 如果还没有加载，先初始化
    if (!comments.value[newsId]) {
      initComments(newsId)
      return []
    }
    return comments.value[newsId] || []
  }

  // 添加评论
  async function addComment(
    newsId: number,
    user: string,
    vote: 'real' | 'fake',
    comment: string,
    imageUrl: string = ''
  ): Promise<Comment | null> {
    try {
      const newComment = await commentApi.addComment(newsId, user, vote, comment, imageUrl)
      
      // 添加到本地缓存
      if (!comments.value[newsId]) {
        comments.value[newsId] = []
      }
      comments.value[newsId].unshift(newComment)
      
      return newComment
    } catch (err) {
      console.error('添加评论失败:', err)
      return null
    }
  }

  // 获取投票统计
  async function getVoteStats(newsId: number) {
    try {
      return await commentApi.getVoteStats(newsId)
    } catch (err) {
      console.error('获取投票统计失败:', err)
      // 如果API失败，从本地数据计算
      const newsComments = getComments(newsId)
      const fakeCount = newsComments.filter(c => c.vote === 'fake').length
      const realCount = newsComments.filter(c => c.vote === 'real').length
      return { fake: fakeCount, real: realCount }
    }
  }

  // 清除评论（用于测试或重置）
  function clearComments(newsId: number) {
    delete comments.value[newsId]
    delete loading.value[newsId]
    delete error.value[newsId]
  }

  return {
    comments: computed(() => comments.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    getComments,
    addComment,
    getVoteStats,
    clearComments,
    initComments
  }
})

