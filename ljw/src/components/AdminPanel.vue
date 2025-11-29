<template>
  <section class="space-y-8">
    <div v-if="!isAdmin" class="alert alert-error flex-col gap-4 text-center shadow-lg">
      <div>
        <h2 class="text-2xl font-bold mb-2">Access Denied</h2>
        <p>Only administrators can access this page. Your current role is: {{ currentRole }}</p>
      </div>
      <router-link to="/">
        <button class="btn btn-outline">Back to Home</button>
      </router-link>
    </div>
    
    <div v-else class="space-y-8">
      <article class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white shadow-2xl">
        <div class="absolute inset-0 opacity-40">
          <div class="w-72 h-72 bg-indigo-500/40 blur-3xl rounded-full absolute -10 -10"></div>
          <div class="w-80 h-80 bg-cyan-400/30 blur-[120px] rounded-full absolute bottom-0 right-0"></div>
        </div>
        <div class="relative flex flex-col gap-6 p-8">
          <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p class="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-sm font-semibold">
                <span class="badge badge-error badge-outline">Admin Mode</span>
                Command Center
              </p>
              <h1 class="text-4xl font-bold mt-2">Operational Control</h1>
              <p class="text-white/70">
                Review users, moderate submissions, and keep the feed trustworthy. All sensitive actions are logged.
              </p>
            </div>
            <div class="flex items-center gap-3">
              <button class="btn btn-outline btn-sm" @click="refreshData">
                Refresh Data
              </button>
              <div class="tabs tabs-boxed bg-white/10 text-white">
                <a
                  v-for="tab in tabItems"
                  :key="tab.key"
                  class="tab"
                  :class="{ 'tab-active bg-white text-slate-900': activeTab === tab.key }"
                  @click="activeTab = tab.key"
                >
                  {{ tab.label }}
                </a>
              </div>
            </div>
          </div>
          <div class="grid gap-4 sm:grid-cols-3">
            <div class="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p class="text-sm text-white/60">Total Users</p>
              <p class="text-3xl font-bold">{{ adminStats.users }}</p>
              <p class="text-xs text-white/60">Active directory entries</p>
            </div>
            <div class="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p class="text-sm text-white/60">News Records</p>
              <p class="text-3xl font-bold">{{ adminStats.news }}</p>
              <p class="text-xs text-white/60">Loaded including archived</p>
            </div>
            <div class="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p class="text-sm text-white/60">Comments Loaded</p>
              <p class="text-3xl font-bold">{{ adminStats.comments }}</p>
              <p class="text-xs text-white/60">Based on current selection</p>
            </div>
          </div>
        </div>
      </article>

      <div v-if="activeTab === 'users'" class="card bg-base-100 shadow-xl border border-base-200">
        <div class="card-body space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p class="badge badge-outline mb-2">User Directory</p>
              <h3 class="card-title text-2xl">Manage Accounts</h3>
            </div>
            <span class="badge badge-outline">{{ users.length }} users</span>
          </div>
          <div v-if="loadingUsers" class="space-y-3">
            <div v-for="i in 2" :key="i" class="skeleton h-24 w-full rounded-2xl"></div>
          </div>
          <div v-else-if="users.length === 0" class="alert alert-info">No users found</div>
          <div v-else class="overflow-x-auto">
            <table class="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in users" :key="user.id">
                  <td>{{ user.id }}</td>
                  <td>{{ user.username }}</td>
                  <td>{{ user.firstName }} {{ user.lastName }}</td>
                  <td>{{ user.email }}</td>
                  <td>
                    <select
                      :value="user.role"
                      class="select select-bordered select-sm"
                      @change="updateUserRole(user.id, ($event.target as HTMLSelectElement).value)"
                    >
                      <option value="READER">READER</option>
                      <option value="MEMBER">MEMBER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td>
                    <div class="flex flex-wrap items-center gap-2">
                      <span
                        v-if="updatingUsers[user.id]"
                        class="badge badge-outline badge-info"
                      >
                        Updating...
                      </span>
                      <span
                        v-else-if="updateMessages[user.id]"
                        class="badge"
                        :class="updateMessages[user.id].type === 'success' ? 'badge-success' : 'badge-error'"
                      >
                        {{ updateMessages[user.id].text }}
                      </span>
                      <button
                        v-if="!updatingUsers[user.id] && !updateMessages[user.id]"
                        class="btn btn-error btn-sm"
                        :disabled="deletingUsers[user.id]"
                        @click="deleteUser(user.id)"
                      >
                        {{ deletingUsers[user.id] ? 'Deleting...' : 'Delete' }}
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'news'" class="card bg-base-100 shadow-xl border border-base-200">
        <div class="card-body space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p class="badge badge-outline mb-2">News Library</p>
              <h3 class="card-title text-2xl">Moderate Submissions</h3>
            </div>
            <span class="badge badge-outline">{{ allNews.length }} records</span>
          </div>
          <div v-if="loadingNews" class="space-y-3">
            <div v-for="i in 2" :key="i" class="skeleton h-36 rounded-2xl"></div>
          </div>
          <div v-else-if="allNews.length === 0" class="alert alert-info">No news found</div>
          <div v-else class="grid gap-4 md:grid-cols-2">
            <div
              v-for="news in allNews"
              :key="news.id"
              class="card border border-base-200 bg-base-100 shadow hover:shadow-2xl transition-all"
            >
              <div class="card-body space-y-2">
                <div class="flex items-center justify-between">
                  <span class="badge badge-neutral badge-outline">ID: {{ news.id }}</span>
                  <span
                    class="badge font-semibold"
                    :class="news.status === 'fake' ? 'badge-error' : 'badge-success'"
                  >
                    {{ news.status === 'fake' ? 'Fake News' : 'Real News' }}
                  </span>
                </div>
                <h4 class="text-lg font-semibold">{{ news.topic }}</h4>
                <p class="text-sm text-base-content/70">
                  Reporter: {{ news.reporter }} · Category: {{ news.category }}
                </p>
                <div class="card-actions justify-end gap-2">
                  <button class="btn btn-outline btn-info btn-sm" @click="viewComments(news.id)">
                    View Comments
                  </button>
                  <button
                    class="btn btn-error btn-sm"
                    :disabled="deletingNews[news.id]"
                    @click="deleteNews(news.id)"
                  >
                    {{ deletingNews[news.id] ? 'Deleting...' : 'Delete' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'comments'" class="card bg-base-100 shadow-lg border border-base-200">
        <div class="card-body space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p class="badge badge-outline mb-2">Comment Oversight</p>
              <h3 class="card-title text-2xl">Inspect Threads</h3>
            </div>
            <span class="text-sm text-base-content/60">Votes recalc after deletion</span>
          </div>
          <div class="grid gap-3 md:grid-cols-3">
            <label class="form-control md:col-span-2">
              <span class="label-text">News ID</span>
              <input
                v-model="commentNewsId"
                type="number"
                class="input input-bordered"
                placeholder="Enter news ID to view comments"
                @keyup.enter="loadComments"
              />
            </label>
            <div class="flex gap-2 items-end">
              <button class="btn btn-primary flex-1" @click="loadComments">Load</button>
              <button
                v-if="commentNewsId"
                class="btn btn-outline flex-1"
                @click="clearCommentSearch"
              >
                Clear
              </button>
            </div>
          </div>

          <div v-if="commentNewsId" class="alert alert-info">
            Viewing comments for News ID: <strong>{{ commentNewsId }}</strong>
          </div>
          <div v-if="loadingComments" class="space-y-3">
            <div v-for="i in 2" :key="i" class="skeleton h-24 rounded-2xl"></div>
          </div>
          <div v-else-if="comments.length === 0 && commentNewsId" class="alert alert-warning">
            No comments for this news
          </div>
          <div v-else-if="comments.length > 0" class="space-y-3">
            <div
              v-for="comment in comments"
              :key="comment.id"
              class="card border border-base-200 bg-base-100 shadow-sm"
            >
              <div class="card-body space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-semibold">{{ comment.user }}</span>
                  <span
                    class="badge"
                    :class="comment.vote === 'fake' ? 'badge-error' : 'badge-success'"
                  >
                    {{ comment.vote === 'fake' ? 'Thinks Fake' : 'Thinks Real' }}
                  </span>
                  <span class="text-xs text-base-content/50">News ID: {{ comment.newsId }}</span>
                </div>
                <p class="text-base-content/80">
                  {{ comment.comment || '(No text)' }}
                </p>
                <div class="flex items-center justify-between text-sm text-base-content/60">
                  <span>{{ comment.time }}</span>
                  <button
                    class="btn btn-error btn-sm"
                    :disabled="deletingComments[comment.id]"
                    @click="deleteComment(comment.id, comment.newsId)"
                  >
                    {{ deletingComments[comment.id] ? 'Deleting...' : 'Delete' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { userApi, newsApi, commentApi, type User } from '../api/api'
import { useNewsStore } from '../stores/newsStore'

const newsStore = useNewsStore()

const activeTab = ref<'users' | 'news' | 'comments'>('users')
const users = ref<User[]>([])
const allNews = ref<any[]>([])
const comments = ref<any[]>([])
const loadingUsers = ref(false)
const loadingNews = ref(false)
const loadingComments = ref(false)
const commentNewsId = ref('')
const updatingUsers = ref<Record<number, boolean>>({})
const deletingUsers = ref<Record<number, boolean>>({})
const deletingNews = ref<Record<number, boolean>>({})
const deletingComments = ref<Record<number, boolean>>({})
const updateMessages = ref<Record<number, { type: 'success' | 'error', text: string }>>({})

const tabItems = [
  { key: 'users', label: 'Users' },
  { key: 'news', label: 'News' },
  { key: 'comments', label: 'Comments' },
] as const

const currentUser = computed(() => {
  const userStr = localStorage.getItem('current_user')
  if (userStr) {
    try {
      return JSON.parse(userStr)
    } catch {
      return null
    }
  }
  return null
})

const currentRole = computed(() => {
  return currentUser.value?.role || 'READER'
})

const isAdmin = computed(() => {
  return currentRole.value === 'ADMIN'
})

const adminStats = computed(() => ({
  users: users.value.length,
  news: allNews.value.length,
  comments: comments.value.length,
}))

onMounted(async () => {
  if (isAdmin.value) {
    await loadUsers()
    await loadNews()
  }
})

watch(activeTab, async (tab) => {
  if (tab === 'users' && users.value.length === 0 && !loadingUsers.value) {
    await loadUsers()
  }
  if (tab === 'news' && allNews.value.length === 0 && !loadingNews.value) {
    await loadNews()
  }
})

async function loadUsers() {
  loadingUsers.value = true
  try {
    users.value = await userApi.getAllUsers()
  } catch (err) {
    console.error('Failed to load users:', err)
  } finally {
    loadingUsers.value = false
  }
}

async function loadNews() {
  loadingNews.value = true
  try {
    // 直接从API获取所有新闻（包括已删除的，管理员可以看到）
    const response = await newsApi.getNews('all', 'all', 1, 10000)
    allNews.value = response.data.map((item: any) => ({
      ...item,
      statusText: item.status === 'fake' ? 'Fake News' : 'Real News',
      statusClass: item.status,
    }))
  } catch (err) {
    console.error('Failed to load news:', err)
    allNews.value = []
  } finally {
    loadingNews.value = false
  }
}

async function loadComments() {
  if (!commentNewsId.value) return
  
  loadingComments.value = true
  try {
    const response = await commentApi.getComments(Number(commentNewsId.value), 1, 1000)
    comments.value = response.data
  } catch (err) {
    console.error('Failed to load comments:', err)
    comments.value = []
  } finally {
    loadingComments.value = false
  }
}

async function updateUserRole(userId: number, newRole: string) {
  updatingUsers.value[userId] = true
  delete updateMessages.value[userId]
  
  try {
    const result = await userApi.updateUserRole(userId, newRole as any)
    if (result.success) {
      updateMessages.value[userId] = { type: 'success', text: 'Updated successfully' }
      // 更新本地数据
      const user = users.value.find(u => u.id === userId)
      if (user) {
        user.role = newRole as any
      }
    } else {
      updateMessages.value[userId] = { type: 'error', text: result.message || 'Update failed' }
    }
  } catch (err) {
    updateMessages.value[userId] = { 
      type: 'error', 
      text: err instanceof Error ? err.message : 'Update failed' 
    }
  } finally {
    updatingUsers.value[userId] = false
    setTimeout(() => {
      delete updateMessages.value[userId]
    }, 3000)
  }
}

async function deleteUser(userId: number) {
  const user = users.value.find(u => u.id === userId)
  if (!user) return
  
  if (!confirm(`Are you sure you want to delete user "${user.username}"? This action cannot be undone.`)) {
    return
  }
  
  deletingUsers.value[userId] = true
  try {
    const result = await userApi.deleteUser(userId)
    if (result.success) {
      users.value = users.value.filter(u => u.id !== userId)
      alert('User deleted successfully')
    } else {
      alert('Delete failed: ' + result.message)
    }
  } catch (err) {
    alert('Delete failed: ' + (err instanceof Error ? err.message : 'Unknown error'))
  } finally {
    deletingUsers.value[userId] = false
  }
}

async function deleteNews(newsId: number) {
  if (!confirm('Are you sure you want to delete this news? Only administrators will be able to see it after deletion.')) {
    return
  }
  
  deletingNews.value[newsId] = true
  try {
    const result = await newsApi.deleteNews(newsId)
    if (result.success) {
      allNews.value = allNews.value.filter(n => n.id !== newsId)
      await newsStore.loadNews()
      alert('News deleted successfully')
    } else {
      alert('Delete failed: ' + result.message)
    }
  } catch (err) {
    alert('Delete failed: ' + (err instanceof Error ? err.message : 'Unknown error'))
  } finally {
    deletingNews.value[newsId] = false
  }
}

async function deleteComment(commentId: number, newsId: number) {
  if (!confirm('Are you sure you want to delete this comment? Votes will be recalculated after deletion.')) {
    return
  }
  
  deletingComments.value[commentId] = true
  try {
    const result = await commentApi.deleteComment(commentId)
    if (result.success) {
      comments.value = comments.value.filter(c => c.id !== commentId)
      alert('Comment deleted successfully. Votes have been recalculated.')
    } else {
      alert('Delete failed: ' + result.message)
    }
  } catch (err) {
    alert('Delete failed: ' + (err instanceof Error ? err.message : 'Unknown error'))
  } finally {
    deletingComments.value[commentId] = false
  }
}

function viewComments(newsId: number) {
  activeTab.value = 'comments'
  commentNewsId.value = newsId.toString()
  loadComments()
}

function clearCommentSearch() {
  commentNewsId.value = ''
  comments.value = []
}

async function refreshData() {
  await Promise.all([
    loadUsers(),
    loadNews(),
  ])
  if (commentNewsId.value) {
    await loadComments()
  }
}
</script>

<style scoped>
</style>

