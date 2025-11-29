<template>
  <section class="space-y-10">
    <template v-if="currentUser">
      <article class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white shadow-2xl">
        <div class="absolute inset-0 opacity-40">
          <div class="w-72 h-72 bg-indigo-500/40 blur-3xl rounded-full absolute -10 -10"></div>
          <div class="w-80 h-80 bg-sky-400/30 blur-[120px] rounded-full absolute bottom-0 right-0"></div>
        </div>
        <div class="relative grid gap-8 p-8 lg:grid-cols-[auto,1fr]">
          <div class="flex flex-col items-center gap-5 text-center lg:text-left lg:items-start">
            <div class="avatar">
              <div class="w-40 rounded-full ring ring-offset-base-100 ring-offset-2" :class="roleMeta.ringClass">
                <img
                  :src="getProfileImage()"
                  :alt="currentUser.username + ' avatar'"
                  @error="handleImageError"
                />
              </div>
            </div>
            <button
              class="btn btn-sm btn-outline btn-accent"
              type="button"
              :disabled="updatingImage || !newProfileImageUrl.trim()"
              @click="updateProfileImage"
            >
              {{ updatingImage ? 'Updating...' : 'Upload Avatar URL' }}
            </button>
            <input
              v-model="newProfileImageUrl"
              class="input input-bordered w-full max-w-xs bg-white/10 text-white placeholder:text-white/60"
              placeholder="https://"
              type="url"
            />
          </div>
          <div class="space-y-4">
            <div class="inline-flex items-center gap-3 rounded-full bg-white/15 px-4 py-1 text-sm font-semibold">
              <span :class="roleMeta.badgeClass">{{ currentUser.role }}</span>
              Access level mapped to social trust
            </div>
            <h1 class="text-4xl font-bold leading-tight">
              {{ currentUser.firstName }} {{ currentUser.lastName }}
            </h1>
            <div class="grid gap-2 text-white/80 text-sm sm:grid-cols-2">
              <p><span class="font-semibold text-white">Username:</span> {{ currentUser.username }}</p>
              <p><span class="font-semibold text-white">Email:</span> {{ currentUser.email }}</p>
              <p><span class="font-semibold text-white">Member since:</span> {{ memberSince }}</p>
              <p><span class="font-semibold text-white">Role:</span> {{ roleMeta.title }}</p>
            </div>
            <div class="grid gap-4 sm:grid-cols-3">
              <div class="rounded-2xl border border-white/20 bg-white/5 p-4 text-center">
                <p class="text-sm text-white/60">Total Comments</p>
                <p class="text-3xl font-bold">{{ totalCount }}</p>
                <p class="text-white/60 text-xs">All-time submissions</p>
              </div>
              <div class="rounded-2xl border border-white/20 bg-white/5 p-4 text-center">
                <p class="text-sm text-white/60">Real Votes</p>
                <p class="text-3xl font-bold text-emerald-300">{{ realCount }}</p>
                <p class="text-white/60 text-xs">Supporting evidence</p>
              </div>
              <div class="rounded-2xl border border-white/20 bg-white/5 p-4 text-center">
                <p class="text-sm text-white/60">Fake Flags</p>
                <p class="text-3xl font-bold text-rose-300">{{ fakeCount }}</p>
                <p class="text-white/60 text-xs">Investigations raised</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <div class="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div class="space-y-6">
          <div class="card bg-base-100 border border-base-200 shadow-xl">
            <div class="card-body space-y-6">
              <div class="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p class="badge badge-outline mb-2">Contribution Matrix</p>
                  <h2 class="card-title text-2xl">Impact & Badges</h2>
                </div>
                <div v-if="badgeSummary?.featuredBadge" class="text-right">
                  <p class="text-xs text-base-content/60">Featured badge</p>
                  <span
                    class="badge badge-outline"
                    :style="getBadgeStyle(badgeSummary.featuredBadge)"
                  >
                    {{ badgeSummary.featuredBadge.title }} · {{ badgeSummary.featuredBadge.tier }}
                  </span>
                </div>
              </div>
              <div v-if="badgeLoading" class="space-y-3">
                <div v-for="i in 3" :key="'badge-skeleton-'+i" class="skeleton h-20 rounded-2xl"></div>
              </div>
              <div v-else-if="badgeError" class="alert alert-error">{{ badgeError }}</div>
              <template v-else-if="badgeSummary">
                <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div class="rounded-2xl border border-base-200 bg-base-100 p-4 text-center">
                    <p class="text-sm text-base-content/60">News Submitted</p>
                    <p class="text-3xl font-bold">{{ badgeSummary.contributions.newsSubmitted }}</p>
                    <p class="text-xs text-base-content/60">Original leads</p>
                  </div>
                  <div class="rounded-2xl border border-base-200 bg-base-100 p-4 text-center">
                    <p class="text-sm text-base-content/60">Comments Posted</p>
                    <p class="text-3xl font-bold">{{ badgeSummary.contributions.commentsPosted }}</p>
                    <p class="text-xs text-base-content/60">Community debates</p>
                  </div>
                  <div class="rounded-2xl border border-base-200 bg-base-100 p-4 text-center">
                    <p class="text-sm text-base-content/60">Real Votes</p>
                    <p class="text-3xl font-bold text-emerald-500">{{ badgeSummary.contributions.realVotes }}</p>
                    <p class="text-xs text-base-content/60">Credibility boosts</p>
                  </div>
                  <div class="rounded-2xl border border-base-200 bg-base-100 p-4 text-center">
                    <p class="text-sm text-base-content/60">Fake Flags</p>
                    <p class="text-3xl font-bold text-rose-500">{{ badgeSummary.contributions.fakeVotes }}</p>
                    <p class="text-xs text-base-content/60">Myth breakers</p>
                  </div>
                </div>
                <div class="rounded-2xl border border-dashed border-base-300 bg-base-200/40 p-5 text-center">
                  <p class="text-base font-semibold">Impact Score</p>
                  <p class="text-4xl font-black text-primary">
                    {{ badgeSummary.contributions.impactScore }}
                  </p>
                  <p class="text-sm text-base-content/60">Weighted by submissions and insights</p>
                </div>
                <div class="grid gap-4 md:grid-cols-2">
                  <div
                    v-for="badge in badgeSummary.badges"
                    :key="badge.code"
                    class="rounded-2xl border border-base-300 bg-base-100/80 p-5"
                  >
                    <div class="flex items-center justify-between gap-3">
                      <div>
                        <p class="text-sm text-base-content/60">{{ badge.metricLabel }}</p>
                        <p class="text-lg font-semibold">{{ badge.title }}</p>
                      </div>
                      <span class="badge badge-outline" :style="getBadgeStyle(badge)">
                        {{ badge.tier }}
                      </span>
                    </div>
                    <p class="text-sm text-base-content/70 mt-2">{{ badge.description }}</p>
                    <div class="mt-4 space-y-2">
                      <progress
                        class="progress progress-info w-full"
                        :value="Math.round(badge.progress * 100)"
                        max="100"
                      ></progress>
                      <div class="flex items-center justify-between text-xs text-base-content/60">
                        <span>{{ badge.currentValue }} pts</span>
                        <span>
                          {{ badge.nextThreshold === -1 ? 'Max tier' : `Next: ${badge.nextThreshold}` }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>

          <div class="card bg-base-100 border border-base-200 shadow-xl">
            <div class="card-body space-y-6">
              <div class="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p class="badge badge-outline mb-2">Activity Timeline</p>
                  <h2 class="card-title text-2xl">Recent Comments</h2>
                </div>
                <span class="text-sm text-base-content/60">
                  Showing last {{ recentComments.length || 0 }} entries
                </span>
              </div>
              <div v-if="loading" class="space-y-3">
                <div v-for="i in 3" :key="i" class="skeleton h-24 rounded-2xl"></div>
              </div>
              <div v-else-if="error" class="alert alert-error">{{ error }}</div>
              <div v-else-if="recentComments.length === 0" class="alert alert-warning">
                No comments yet. Start participating!
              </div>
              <ul v-else class="space-y-4">
                <li
                  v-for="c in recentComments"
                  :key="c.id"
                  class="relative rounded-2xl border border-base-200 bg-base-100/80 p-5 pl-10"
                >
                  <span
                    class="absolute left-3 top-6 h-4 w-4 rounded-full border-2"
                    :class="c.vote === 'real' ? 'border-success bg-success/20' : 'border-error bg-error/20'"
                  ></span>
                  <span class="absolute left-5 top-0 h-full border-l border-dashed border-base-300" aria-hidden="true"></span>
                  <div class="flex flex-wrap items-center gap-3">
                    <span
                      class="badge"
                      :class="c.vote === 'real' ? 'badge-success' : 'badge-error'"
                    >
                      {{ c.vote==='real' ? 'Real' : 'Fake' }}
                    </span>
                    <router-link :to="`/news/${c.newsId}`" class="link font-semibold">
                      {{ getNewsTitle(c.newsId) }}
                    </router-link>
                    <span class="text-xs text-base-content/60">{{ c.time }}</span>
                  </div>
                  <p class="text-base-content/80 whitespace-pre-line">
                    {{ c.comment || '(No text)' }}
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <aside class="space-y-6">
          <div class="card bg-base-100 border border-base-200 shadow-lg">
            <div class="card-body space-y-4">
              <h3 class="card-title text-xl">Profile Checklist</h3>
              <ul class="space-y-3 text-sm text-base-content/70">
                <li class="flex items-center gap-2">
                  <span class="badge badge-success badge-outline"></span>
                  Keep avatar updated for credibility
                </li>
                <li class="flex items-center gap-2">
                  <span class="badge badge-info badge-outline"></span>
                  Use official sources in comments
                </li>
                <li class="flex items-center gap-2">
                  <span class="badge badge-warning badge-outline"></span>
                  Avoid biased phrasing, cite evidence
                </li>
                <li class="flex items-center gap-2">
                  <span class="badge badge-neutral badge-outline"></span>
                  Reach out to admins for role upgrade
                </li>
              </ul>
            </div>
          </div>

          <div class="card bg-base-100 border border-base-200 shadow-lg">
            <div class="card-body space-y-4">
              <h3 class="card-title text-xl">Quick Actions</h3>
              <div class="space-y-3">
                <router-link to="/">
                  <button class="btn btn-primary w-full">Back to Home</button>
                </router-link>
                <button class="btn btn-outline w-full" @click="logout">Logout</button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </template>

    <div v-else class="card bg-base-100 border border-base-200 shadow-xl">
      <div class="card-body space-y-4">
        <div class="alert alert-warning flex-col gap-3">
          <span>Not logged in. Please login first.</span>
          <router-link to="/">
            <button class="btn btn-primary btn-sm">Go to Home</button>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { commentApi, userApi, type Comment, type BadgeSummary, type BadgeInfo } from '../api/api'
import { useNewsStore } from '../stores/newsStore'

const router = useRouter()
const newsStore = useNewsStore()
const loading = ref(false)
const error = ref<string | null>(null)
const updatingImage = ref(false)
const newProfileImageUrl = ref('')
const badgeSummary = ref<BadgeSummary | null>(null)
const badgeLoading = ref(false)
const badgeError = ref<string | null>(null)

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

const totalCount = ref(0)
const realCount = ref(0)
const fakeCount = ref(0)
const recentComments = ref<Comment[]>([])
const newsTitles = ref<Record<number, string>>({})

const roleMeta = computed(() => {
  switch (currentUser.value?.role) {
    case 'ADMIN':
      return { badgeClass: 'badge badge-error badge-outline', ringClass: 'ring-error', title: 'Administrator', }
    case 'MEMBER':
      return { badgeClass: 'badge badge-success badge-outline', ringClass: 'ring-success', title: 'Member Contributor', }
    default:
      return { badgeClass: 'badge badge-info badge-outline', ringClass: 'ring-info', title: 'Reader', }
  }
})

const memberSince = computed(() => {
  // 临时示意：从用户名hash生成一个稳定日期
  if (!currentUser.value) return 'Unknown'
  const base = currentUser.value.username.charCodeAt(0) || 65
  return `202${base % 3}-0${(base % 9) + 1}-15`
})

onMounted(async () => {
  if (currentUser.value) {
    await Promise.all([loadUserData(), loadBadgeSummary()])
  }
})

function getProfileImage(): string {
  if (currentUser.value?.profileImage) {
    return currentUser.value.profileImage
  }
  // 默认头像：使用UI Avatars生成
  const name = currentUser.value 
    ? `${currentUser.value.firstName}+${currentUser.value.lastName}` 
    : 'User'
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=277ce7&color=fff&size=200`
}

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.src = getProfileImage()
}

async function updateProfileImage() {
  if (!currentUser.value || !newProfileImageUrl.value.trim()) return
  
  updatingImage.value = true
  try {
    const result = await userApi.updateProfileImage(currentUser.value.userId, newProfileImageUrl.value.trim())
    if (result.success) {
      // 更新本地存储的用户信息
      const updatedUser = {
        ...currentUser.value,
        profileImage: result.profileImage || newProfileImageUrl.value.trim()
      }
      localStorage.setItem('current_user', JSON.stringify(updatedUser))
      newProfileImageUrl.value = ''
      alert('Profile image updated successfully!')
    } else {
      alert('Failed to update profile image: ' + result.message)
    }
  } catch (err) {
    alert('Failed to update profile image: ' + (err instanceof Error ? err.message : 'Unknown error'))
    console.error('Failed to update profile image:', err)
  } finally {
    updatingImage.value = false
  }
}

async function loadUserData() {
  if (!currentUser.value) return
  
  loading.value = true
  error.value = null
  
  try {
    const response = await commentApi.getUserComments(currentUser.value.username, 5)
    totalCount.value = response.stats.totalCount
    realCount.value = response.stats.realCount
    fakeCount.value = response.stats.fakeCount
    recentComments.value = response.recentComments
    
    // 加载相关新闻标题
    for (const comment of recentComments.value) {
      const news = await newsStore.getNewsById(comment.newsId)
      if (news) {
        newsTitles.value[comment.newsId] = news.topic
      } else {
        newsTitles.value[comment.newsId] = `News #${comment.newsId}`
      }
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to load user data'
    console.error('Failed to load user data:', err)
  } finally {
    loading.value = false
  }
}

async function loadBadgeSummary() {
  if (!currentUser.value) return
  badgeLoading.value = true
  badgeError.value = null
  try {
    badgeSummary.value = await userApi.getUserBadges(currentUser.value.userId)
  } catch (err) {
    badgeError.value = err instanceof Error ? err.message : 'Failed to load badges'
    console.error('Failed to load badges:', err)
  } finally {
    badgeLoading.value = false
  }
}

function logout() {
  localStorage.removeItem('login_user')
  localStorage.removeItem('current_user')
  router.replace('/')
  location.reload()
}

function getNewsTitle(newsId: number) {
  return newsTitles.value[newsId] || `News #${newsId}`
}

function getBadgeStyle(badge?: BadgeInfo | null) {
  if (!badge) return {}
  return {
    borderColor: badge.accent,
    color: badge.accent,
  }
}
</script>

<style scoped>
</style>
