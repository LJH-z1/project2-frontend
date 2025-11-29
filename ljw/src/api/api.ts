// API基础配置
const API_BASE_URL = 'http://localhost:8080/api'

// 通用请求函数
async function request<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    })

    if (!response.ok) {
      // 尝试解析错误消息
      let errorMessage = `API request failed: ${response.statusText}`
      try {
        const errorData = await response.json()
        if (errorData.message) {
          errorMessage = errorData.message
        }
      } catch {
        // 如果无法解析JSON，使用默认消息
      }
      throw new Error(errorMessage)
    }

    return response.json()
  } catch (error) {
    if (error instanceof Error) {
      // 如果是网络错误
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        throw new Error('Cannot connect to server. Please check if the backend is running.')
      }
      throw error
    }
    throw new Error('Unknown error occurred')
  }
}

// 用户相关API
export interface User {
  id: number
  username: string
  firstName: string
  lastName: string
  email: string
  profileImage: string
  role: 'READER' | 'MEMBER' | 'ADMIN'
}

export interface ContributionSummary {
  newsSubmitted: number
  commentsPosted: number
  realVotes: number
  fakeVotes: number
  impactScore: number
}

export interface BadgeInfo {
  code: string
  title: string
  description: string
  tier: 'Gold' | 'Silver' | 'Bronze' | 'None'
  metricLabel: string
  currentValue: number
  nextThreshold: number
  progress: number
  accent: string
  unlocked: boolean
}

export interface BadgeSummary {
  contributions: ContributionSummary
  badges: BadgeInfo[]
  featuredBadge: BadgeInfo
}

export const userApi = {
  // 注册
  register: async (
    username: string,
    password: string,
    firstName: string,
    lastName: string,
    email: string,
    profileImage: string = ''
  ) => {
    return request<{ success: boolean; message: string }>('/users/register', {
      method: 'POST',
      body: JSON.stringify({ username, password, firstName, lastName, email, profileImage }),
    })
  },

  // 登录
  login: async (username: string, password: string) => {
    return request<{
      success: boolean
      message: string
      username?: string
      userId?: number
      role?: string
      firstName?: string
      lastName?: string
      email?: string
      profileImage?: string
    }>('/users/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    })
  },

  // 获取所有用户（管理员）
  getAllUsers: async (): Promise<User[]> => {
    return request<User[]>('/users')
  },

  // 获取用户信息
  getUserById: async (id: number): Promise<User> => {
    return request<User>(`/users/${id}`)
  },

  // 更新用户角色（管理员）
  updateUserRole: async (userId: number, role: 'READER' | 'MEMBER' | 'ADMIN') => {
    return request<{ success: boolean; message: string }>(`/users/${userId}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    })
  },

  // 删除用户（管理员）
  deleteUser: async (userId: number) => {
    return request<{ success: boolean; message: string }>(`/users/${userId}`, {
      method: 'DELETE',
    })
  },

  // 更新用户头像
  updateProfileImage: async (userId: number, profileImageUrl: string) => {
    return request<{ success: boolean; message: string; profileImage?: string }>(`/users/${userId}/profile-image`, {
      method: 'PUT',
      body: JSON.stringify({ profileImage: profileImageUrl }),
    })
  },

  // 获取用户勋章/贡献
  getUserBadges: async (userId: number): Promise<BadgeSummary> => {
    return request<BadgeSummary>(`/users/${userId}/badges`)
  },
}

// 新闻相关API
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
}

export interface NewsListResponse {
  data: NewsItem[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

export const newsApi = {
  // 获取新闻列表
  getNews: async (
    filterType: 'all' | 'fake' | 'real' = 'all',
    category: string = 'all',
    page: number = 1,
    perPage: number = 10
  ): Promise<NewsListResponse> => {
    const params = new URLSearchParams({
      filterType,
      category,
      page: page.toString(),
      perPage: perPage.toString(),
    })
    return request<NewsListResponse>(`/news?${params}`)
  },

  // 获取新闻详情
  getNewsById: async (id: number): Promise<NewsItem> => {
    return request<NewsItem>(`/news/${id}`)
  },

  // 获取所有分类
  getCategories: async (): Promise<string[]> => {
    return request<string[]>('/news/categories')
  },

  // 搜索新闻
  searchNews: async (
    keyword: string,
    filterType: 'all' | 'fake' | 'real' = 'all',
    page: number = 1,
    perPage: number = 10
  ): Promise<NewsListResponse> => {
    const params = new URLSearchParams({
      keyword,
      filterType,
      page: page.toString(),
      perPage: perPage.toString(),
    })
    return request<NewsListResponse>(`/news/search?${params}`)
  },

  // 提交新闻（Member角色）
  createNews: async (
    topic: string,
    shortDetail: string,
    detail: string,
    reporter: string,
    imgUrl: string,
    category: string,
    submitterId: number
  ): Promise<{ success: boolean; message: string; news: NewsItem }> => {
    return request('/news', {
      method: 'POST',
      body: JSON.stringify({
        topic,
        shortDetail,
        detail,
        reporter,
        imgUrl,
        category,
        submitterId,
      }),
    })
  },

  // 删除新闻（管理员）
  deleteNews: async (id: number): Promise<{ success: boolean; message: string }> => {
    return request(`/news/${id}`, {
      method: 'DELETE',
    })
  },
}

// 评论相关API
export interface Comment {
  id: number
  newsId: number
  user: string
  vote: 'real' | 'fake'
  comment: string
  imageUrl: string
  time: string
}

export interface CommentListResponse {
  data: Comment[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

export interface VoteStats {
  fake: number
  real: number
}

export interface UserCommentsResponse {
  stats: {
    totalCount: number
    realCount: number
    fakeCount: number
  }
  recentComments: Comment[]
}

export const commentApi = {
  // 获取新闻的评论列表
  getComments: async (newsId: number, page: number = 1, perPage: number = 5): Promise<CommentListResponse> => {
    const params = new URLSearchParams({
      page: page.toString(),
      perPage: perPage.toString(),
    })
    return request<CommentListResponse>(`/comments/news/${newsId}?${params}`)
  },

  // 添加评论
  addComment: async (
    newsId: number,
    user: string,
    vote: 'real' | 'fake',
    comment: string,
    imageUrl: string = ''
  ): Promise<Comment> => {
    return request<Comment>('/comments', {
      method: 'POST',
      body: JSON.stringify({
        newsId,
        user,
        vote,
        comment,
        imageUrl,
      }),
    })
  },

  // 获取投票统计
  getVoteStats: async (newsId: number): Promise<VoteStats> => {
    return request<VoteStats>(`/comments/news/${newsId}/stats`)
  },

  // 获取用户评论和统计
  getUserComments: async (username: string, limit: number = 5): Promise<UserCommentsResponse> => {
    const params = new URLSearchParams({
      limit: limit.toString(),
    })
    return request<UserCommentsResponse>(`/comments/user/${username}?${params}`)
  },

  // 删除评论（管理员）
  deleteComment: async (id: number): Promise<{ success: boolean; message: string }> => {
    return request(`/comments/${id}`, {
      method: 'DELETE',
    })
  },
}

