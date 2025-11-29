<template>
  <section class="space-y-10">
    <div v-if="loading" class="flex flex-col items-center gap-4 py-24 text-base-content/60">
      <span class="loading loading-spinner loading-lg text-primary" aria-hidden="true"></span>
      <p>Loading verified story...</p>
    </div>

    <div v-else-if="news" class="space-y-10">
      <article
        class="relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-2xl"
        :style="heroStyle"
      >
        <div class="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-slate-900/90"></div>
        <div class="relative grid gap-10 p-8 lg:grid-cols-[3fr_2fr]">
          <div class="space-y-6">
            <div class="flex flex-wrap items-center gap-3">
              <span
                class="badge badge-lg text-sm font-semibold"
                :class="news.status === 'fake' ? 'badge-error' : 'badge-success'"
              >
                {{ news.statusText }}
              </span>
              <span class="badge badge-outline badge-lg">{{ news.category }}</span>
              <span class="badge badge-outline badge-neutral">ID: {{ news.id }}</span>
            </div>
            <header class="space-y-4">
              <p class="text-sm uppercase tracking-[0.3em] text-white/70">
                Social Anti-Fake News System
              </p>
              <h1 class="text-4xl font-extrabold leading-tight sm:text-5xl">{{ news.topic }}</h1>
            </header>
            <div class="flex flex-wrap gap-4 text-sm text-white/80">
              <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1">
                Reporter
                <span class="font-semibold">{{ news.reporter }}</span>
              </span>
              <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1">
                Timestamp
                <span>{{ news.time }}</span>
              </span>
            </div>
            <p class="text-lg leading-relaxed text-white/90 whitespace-pre-line">
              {{ news.detail }}
            </p>
          </div>
          <div class="space-y-6 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur">
            <p class="text-sm uppercase tracking-[0.3em] text-white/60">Community Snapshot</p>
            <div class="flex items-center gap-6">
              <div
                class="radial-progress text-cyan-300"
                :style="`--value:${voteChart.realPct}; --size:7rem; --thickness:10px;`"
                role="progressbar"
                aria-label="Real vote percentage"
              >
                <span class="text-xl font-semibold">{{ voteChart.realPct }}%</span>
              </div>
              <div class="space-y-3 text-sm text-white/80">
                <div class="flex items-center gap-2">
                  <span class="badge badge-success badge-outline"></span>
                  {{ voteStats.real }} think it is accurate
                </div>
                <div class="flex items-center gap-2">
                  <span class="badge badge-error badge-outline"></span>
                  {{ voteStats.fake }} flagged as fake
                </div>
                <p class="text-white/60">
                  {{ voteChart.total }} verified participants
                </p>
              </div>
            </div>
            <div class="grid gap-3 text-sm text-white/80">
              <div class="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span>Evidence score</span>
                <span class="font-semibold">{{ voteChart.realPct }} / 100</span>
              </div>
              <div class="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span>Last updated</span>
                <span class="font-semibold">{{ news.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </article>

      <div class="grid gap-8 lg:grid-cols-[1fr_1fr] xl:grid-cols-[1fr_1.2fr]">
        <div class="card bg-base-100 shadow-xl border border-base-200">
          <div class="card-body space-y-6">
            <div>
              <p class="badge badge-outline mb-3">Community Verdict</p>
              <h3 class="text-2xl font-semibold">Cast your vote & share context</h3>
              <p class="text-sm text-base-content/70">
                Every vote updates the authenticity score in real time. Add evidence to strengthen the claim.
              </p>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <button
                :class="getVoteButtonClasses('real')"
                type="button"
                aria-pressed="true"
                @click="vote = 'real'"
              >
                👍 Real ({{ voteStats.real }})
              </button>
              <button
                :class="getVoteButtonClasses('fake')"
                type="button"
                aria-pressed="true"
                @click="vote = 'fake'"
              >
                👎 Fake ({{ voteStats.fake }})
              </button>
            </div>
            <p class="text-xs text-base-content/60">
              Current selection:
              <span
                class="badge"
                :class="vote === 'real' ? 'badge-success' : 'badge-error'"
              >
                {{ vote === 'real' ? 'Real' : 'Fake' }}
              </span>
            </p>
            <form class="space-y-4" @submit.prevent="submitVote">
              <label class="form-control">
                <span class="label-text">Your opinion (optional)</span>
                <textarea
                  v-model="commentInput"
                  class="textarea textarea-bordered"
                  placeholder="Share supporting facts, timeline, or references"
                  maxlength="200"
                  rows="3"
                />
              </label>
              <div class="space-y-2">
                <label class="form-control">
                  <span class="label-text">Attach evidence (image optional)</span>
                  <div class="grid gap-3 sm:grid-cols-2">
                    <input
                      v-model="imageUrlInput"
                      class="input input-bordered"
                      placeholder="Paste image URL"
                    />
                    <input
                      ref="commentImageFileInput"
                      type="file"
                      accept="image/*"
                      class="file-input file-input-bordered w-full"
                      @change="handleCommentImageChange"
                    />
                  </div>
                </label>
                <div v-if="commentImageName || commentImageError" class="flex flex-wrap items-center gap-2 text-xs">
                  <span v-if="commentImageName" class="badge badge-info badge-outline">
                    {{ commentImageName }}
                  </span>
                  <span v-if="commentImageError" class="text-error">{{ commentImageError }}</span>
                  <button
                    v-if="commentImageName"
                    class="btn btn-ghost btn-xs"
                    type="button"
                    @click="clearCommentImageFile"
                  >
                    Remove image
                  </button>
                </div>
                <p class="text-xs text-base-content/60">
                  You can upload a local image up to 3MB; it will be embedded with your comment.
                </p>
              </div>
              <button class="btn btn-primary w-full" type="submit" :disabled="submitting">
                {{ submitting ? 'Submitting...' : 'Submit Vote & Comment' }}
              </button>
            </form>
          </div>
        </div>

        <div class="card bg-base-100 shadow-xl border border-base-200">
          <div class="card-body space-y-6">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p class="badge badge-outline mb-2">Community Feedback</p>
                <h3 class="card-title text-2xl">
                  Comments ({{ allComments.length }} total)
                </h3>
              </div>
              <div class="join">
                <button class="btn btn-sm join-item" :disabled="commentPage===1" @click="commentPage--">
                  Previous
                </button>
                <button class="btn btn-sm join-item" :disabled="commentPage===commentPageCount" @click="commentPage++">
                  Next
                </button>
              </div>
            </div>
            <div v-if="pagedComments.length === 0" class="alert alert-info">
              No comments yet. Be the first to vote!
            </div>
            <ul v-else class="space-y-5">
              <li
                v-for="c in pagedComments"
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
                    {{ c.vote === 'real' ? 'Thinks Real' : 'Thinks Fake' }}
                  </span>
                  <span class="font-semibold">{{ c.user }}</span>
                  <span class="text-xs text-base-content/60">{{ c.time }}</span>
                </div>
                <p class="text-base-content/80 whitespace-pre-line">
                  {{ c.comment || '(No text provided)' }}
                </p>
                <img
                  v-if="c.imageUrl"
                  :src="c.imageUrl"
                  :alt="`Evidence from ${c.user}`"
                  class="mt-3 rounded-lg border border-base-200 max-h-48 w-full object-cover"
                />
              </li>
            </ul>
            <div class="text-sm text-base-content/60 text-right">
              Page {{ commentPage }} / {{ commentPageCount }}
            </div>
          </div>
        </div>
      </div>

      <div class="flex justify-end">
        <router-link to="/">
          <button class="btn btn-outline">Back to News List</button>
        </router-link>
      </div>
    </div>

    <div v-else class="alert alert-error">News not found</div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useNewsStore } from '../stores/newsStore'
import { useCommentStore } from '../stores/commentStore'

const props = defineProps<{newsId:number|null}>()
const route = useRoute()
const newsStore = useNewsStore()
const commentStore = useCommentStore()

const realId = computed(() => props.newsId ?? +(route.params.id || 0))

const news = ref<any>(null)
const loading = ref(false)

async function loadNews() {
  const id = realId.value
  if (!id) return
  
  loading.value = true
  try {
    news.value = await newsStore.getNewsById(id)
  } catch (err) {
    console.error('加载新闻失败:', err)
  } finally {
    loading.value = false
  }
}

watch(realId, async (id) => {
  if (id) {
    await loadNews()
    await commentStore.initComments(id)
    await refreshVoteStats()
  }
}, { immediate: true })

const allComments = computed(() => {
  const id = realId.value
  return id ? commentStore.getComments(id) : []
})

const vote = ref<'real' | 'fake'>('real')
const commentInput = ref('')
const imageUrlInput = ref('')
const submitting = ref(false)
const voteStats = ref<{ fake: number, real: number }>({ fake: 0, real: 0 })
const commentImageName = ref('')
const commentImageError = ref('')
const commentImageFileInput = ref<HTMLInputElement | null>(null)

const voteChart = computed(() => {
  const total = voteStats.value.fake + voteStats.value.real
  const realPct = total ? Math.round((voteStats.value.real / total) * 100) : 50
  const fakePct = total ? 100 - realPct : 50
  return {
    total,
    realPct,
    fakePct,
  }
})

const heroStyle = computed(() => {
  if (!news.value?.imgUrl) {
    return {}
  }
  return {
    backgroundImage: `linear-gradient(120deg, rgba(15,23,42,0.9), rgba(30,27,75,0.6)), url(${news.value.imgUrl})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }
})

async function refreshVoteStats() {
  if (!news.value) return
  try {
    const stats = await commentStore.getVoteStats(news.value.id)
    voteStats.value = stats
  } catch (err) {
    console.error('Failed to load vote stats:', err)
  }
}

async function submitVote() {
  if (!news.value || submitting.value) return
  
  submitting.value = true
  try {
    const username = localStorage.getItem('login_user') || 'Anonymous User'
    const newComment = await commentStore.addComment(
      news.value.id,
      username,
      vote.value,
      commentInput.value,
      imageUrlInput.value
    )
    
    if (newComment) {
      const stats = await commentStore.getVoteStats(news.value.id)
      await newsStore.updateNewsStatus(news.value.id, stats.fake, stats.real)
      voteStats.value = stats
      commentInput.value = ''
      clearCommentImageFile()
    }
  } catch (err) {
    console.error('提交评论失败:', err)
    alert('提交失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}

const commentPage = ref(1)
const commentPerPage = 5
const commentPageCount = computed(() => Math.max(1, Math.ceil(allComments.value.length / commentPerPage)))

const pagedComments = computed(() => {
  const start = (commentPage.value - 1) * commentPerPage
  return allComments.value.slice(start, start + commentPerPage)
})

watch([allComments, commentPageCount], () => {
  if (commentPage.value > commentPageCount.value) commentPage.value = 1
})

watch(realId, () => {
  commentPage.value = 1
})

watch(allComments, () => {
  refreshVoteStats()
})

function handleCommentImageChange(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  commentImageError.value = ''
  if (!file.type.startsWith('image/')) {
    commentImageError.value = 'Only image files are allowed'
    target.value = ''
    return
  }
  const maxSize = 3 * 1024 * 1024
  if (file.size > maxSize) {
    commentImageError.value = 'Image too large (max 3MB)'
    target.value = ''
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    imageUrlInput.value = reader.result as string
    commentImageName.value = file.name
  }
  reader.onerror = () => {
    commentImageError.value = 'Failed to read image, please try again'
    target.value = ''
  }
  reader.readAsDataURL(file)
}

function clearCommentImageFile() {
  imageUrlInput.value = ''
  commentImageName.value = ''
  commentImageError.value = ''
  if (commentImageFileInput.value) {
    commentImageFileInput.value.value = ''
  }
}

function getVoteButtonClasses(option: 'real' | 'fake') {
  const base = ['btn', 'transition-all', 'duration-200']
  if (option === 'real') {
    return [
      ...base,
      vote.value === 'real'
        ? 'bg-success text-success-content border-success shadow-lg shadow-success/30'
        : 'btn-outline border-success text-success'
    ]
  }
  return [
    ...base,
    vote.value === 'fake'
      ? 'bg-error text-error-content border-error shadow-lg shadow-error/30'
      : 'btn-outline border-error text-error'
  ]
}
</script>

<style scoped>
</style>

