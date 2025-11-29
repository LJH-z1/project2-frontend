<template>
  <section class="space-y-8">
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-sky-500 to-cyan-400 text-white shadow-2xl">
      <div class="absolute inset-0 opacity-40">
        <div class="w-44 h-44 bg-white/30 blur-2xl rounded-full absolute -left-10 top-0"></div>
        <div class="w-56 h-56 bg-white/20 blur-[90px] rounded-full absolute bottom-0 right-0"></div>
      </div>
      <div class="relative grid gap-6 px-6 sm:px-10 py-12 lg:grid-cols-2">
        <div class="space-y-4">
          <p class="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">
            Trusted News Radar
            <span class="badge badge-outline badge-success">Live</span>
          </p>
          <h1 class="text-4xl font-bold leading-tight sm:text-5xl">Explore, filter, and verify crowdsourced news.</h1>
          <p class="text-white/80">
            Filter by credibility, categories, or run cross-news search. Every entry carries a transparent ID so you can audit the conversation quickly.
          </p>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-2xl bg-white/15 p-4 backdrop-blur">
            <p class="text-sm text-white/70">Total Entries</p>
            <p class="text-3xl font-bold">{{ filtered.length }}</p>
            <p class="text-xs text-white/60">after current filters</p>
          </div>
          <div class="rounded-2xl bg-white/15 p-4 backdrop-blur">
            <p class="text-sm text-white/70">Active Categories</p>
            <p class="text-3xl font-bold">{{ categories.length }}</p>
            <p class="text-xs text-white/60">covering all topics</p>
          </div>
        </div>
      </div>
    </div>

    <div class="card bg-base-100 shadow-xl border border-base-200">
      <div class="card-body gap-6">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div class="form-control flex-1">
            <label class="label">
              <span class="label-text text-base font-semibold">Search news</span>
            </label>
            <div class="relative">
              <label class="input-group">
                <span class="bg-base-200 text-base-content/70 hidden sm:flex">Keyword</span>
                <input
                  v-model="searchKeyword"
                  class="input input-bordered w-full"
                  placeholder="Topic, detail, reporter, or status"
                  @input="onKeywordInput"
                  @focus="onSearchFocus"
                  @blur="onSearchBlur"
                  @keyup.enter="handleSearch(true)"
                />
                <button class="btn btn-primary" @click="handleSearch(true)">Search</button>
              </label>
              <div
                v-if="suggestionPanelVisible && searchSuggestions.length"
                class="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-2xl border border-base-200 bg-base-100 shadow-xl"
              >
                <p class="px-4 py-2 text-xs uppercase tracking-wide text-base-content/50">
                  Suggestions
                </p>
                <button
                  v-for="suggestion in searchSuggestions"
                  :key="suggestion.id"
                  class="w-full px-4 py-3 text-left hover:bg-base-200 flex flex-col gap-1"
                  @mousedown.prevent
                  @click="selectSuggestion(suggestion.topic)"
                >
                  <span class="font-semibold" v-html="highlightText(suggestion.topic)"></span>
                  <span class="text-xs text-base-content/60 line-clamp-2" v-html="highlightText(suggestion.shortDetail)"></span>
                </button>
              </div>
            </div>
          </div>
          <button
            v-if="searchKeyword"
            class="btn btn-outline btn-error lg:self-end"
            @click="clearSearch"
          >
            Clear
          </button>
        </div>
        <div class="grid gap-4 md:grid-cols-3">
          <label class="form-control">
            <span class="label-text">Status Filter</span>
            <select v-model="filterType" class="select select-bordered">
              <option value="all">All</option>
              <option value="fake">Fake News</option>
              <option value="real">Real News</option>
        </select>
      </label>
          <label class="form-control">
            <span class="label-text">Category</span>
            <select v-model="selectedCategory" class="select select-bordered">
              <option value="all">All Categories</option>
              <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </label>
          <label class="form-control">
            <span class="label-text">Items per page</span>
            <select v-model="perPage" class="select select-bordered">
              <option v-for="opt in [5,10,20]" :key="opt" :value="opt">{{ opt }}</option>
            </select>
      </label>
        </div>
      </div>
    </div>

    <div v-if="isLoading" class="grid gap-6 md:grid-cols-2">
      <div v-for="n in 4" :key="n" class="skeleton h-48 rounded-2xl"></div>
    </div>
    <div v-else-if="pagedData.length === 0" class="alert alert-info flex-col items-start gap-2">
      <h3 class="text-lg font-semibold">No news found for the current filters</h3>
      <p>Try clearing the search keyword or picking another category/status.</p>
    </div>
    <div v-else class="grid gap-6 md:grid-cols-2">
      <div
        v-for="item in pagedData"
        :key="item.id"
        class="card bg-base-100 border border-base-200 shadow-xl hover:shadow-2xl transition-shadow animate-card"
      >
        <div class="card-body space-y-3">
          <div class="flex flex-wrap items-center gap-2 text-sm">
            <span
              class="badge font-semibold"
              :class="item.status === 'fake' ? 'badge-error' : 'badge-success'"
            >
              {{ item.statusText }}
            </span>
            <span class="badge badge-outline">{{ item.category }}</span>
            <span class="badge badge-neutral badge-outline">ID: {{ item.id }}</span>
          </div>
          <h3 class="card-title text-xl" v-html="highlightText(item.topic)"></h3>
          <p class="text-base-content/80 line-clamp-3" v-html="highlightText(item.shortDetail)"></p>
          <div class="flex items-center justify-between text-sm text-base-content/70">
            <span>Reporter: {{ item.reporter }}</span>
            <span>{{ item.time }}</span>
          </div>
          <div class="card-actions justify-between items-center">
            <div class="text-xs text-base-content/50">Status synced from community votes</div>
            <router-link :to="`/news/${item.id}`">
              <button class="btn btn-primary btn-sm">View Details</button>
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-base-200 bg-base-100 px-4 py-3 shadow-sm">
      <p class="text-sm text-base-content/70">
        {{ rangeLabel }}
      </p>
      <div class="join shadow">
        <button class="btn join-item btn-sm" :disabled="page===1" @click="toPrev">Prev</button>
        <template v-for="(btn, idx) in pageItems" :key="`page-${btn}-${idx}`">
          <span v-if="btn === '…'" class="join-item px-3 text-base-content/50">…</span>
          <button
            v-else
            class="btn join-item btn-sm"
            :class="{ 'btn-active btn-primary text-white': page === btn }"
            @click="goToPage(btn as number)"
          >
            {{ btn }}
          </button>
        </template>
        <button class="btn join-item btn-sm" :disabled="page===pageCount" @click="toNext">Next</button>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import { useNewsStore } from '../stores/newsStore'
import { newsApi } from '../api/api'

const newsStore = useNewsStore()
const { loading: storeLoading } = storeToRefs(newsStore)
const allNews = newsStore.allNews

const filterType = ref<'all' | 'fake' | 'real'>('all')
const selectedCategory = ref<string>('all')
const perPage = ref(5)
const page = ref(1)
const searchKeyword = ref('')
const searchResults = ref<any[]>([])
const isSearching = ref(false)
const totalResults = ref(0)
const totalPages = ref(1)
const searchSuggestions = computed(() => {
  const keyword = searchKeyword.value.trim().toLowerCase()
  if (keyword.length < 2) return []
  return (allNews.value || [])
    .filter((item) =>
      item.topic.toLowerCase().includes(keyword) ||
      item.shortDetail.toLowerCase().includes(keyword)
    )
    .slice(0, 6)
})
const suggestionPanelVisible = ref(false)
const hasSearchFocus = ref(false)

watch(searchSuggestions, (list) => {
  if (hasSearchFocus.value) {
    suggestionPanelVisible.value = list.length > 0
  }
})

const categories = computed(() => newsStore.getAllCategories())
const isLoading = storeLoading
const activeKeyword = computed(() => searchKeyword.value.trim())

const filtered = computed(() => {
  if (isSearching.value) {
    return searchResults.value
  }
  return newsStore.getFilteredNews(filterType.value, selectedCategory.value)
})

const pageCount = computed(() => {
  if (isSearching.value) {
    return totalPages.value
  }
  return Math.max(1, Math.ceil(filtered.value.length / perPage.value))
})

const pagedData = computed(() => {
  if (isSearching.value) {
    return searchResults.value
  }
  const start = (page.value - 1) * perPage.value
  return filtered.value.slice(start, start + perPage.value)
})

const totalEntries = computed(() => (isSearching.value ? totalResults.value : filtered.value.length))
const rangeLabel = computed(() => {
  if (!totalEntries.value) return 'No records available'
  const start = (page.value - 1) * perPage.value + 1
  const end = start + pagedData.value.length - 1
  return `Showing ${start}-${end} of ${totalEntries.value} records`
})

const pageItems = computed<(number | '…')[]>(() => {
  const total = pageCount.value
  const current = page.value
  const delta = 1
  const pages: Array<number | '…'> = []
  const range: number[] = []
  const start = Math.max(1, current - delta)
  const end = Math.min(total, current + delta)
  for (let i = start; i <= end; i += 1) {
    range.push(i)
  }
  if (range[0] > 1) {
    pages.push(1)
    if (range[0] > 2) pages.push('…')
  }
  pages.push(...range)
  if (range[range.length - 1] < total) {
    if (range[range.length - 1] < total - 1) pages.push('…')
    pages.push(total)
  }
  return pages
})

let searchTimer: ReturnType<typeof setTimeout> | null = null

async function handleSearch(resetPage = false) {
  if (resetPage) page.value = 1
  const keyword = searchKeyword.value.trim()
  if (!keyword) {
    clearSearch()
    return
  }
  
  isSearching.value = true
  try {
    const response = await newsApi.searchNews(
      keyword,
      filterType.value,
      page.value,
      perPage.value
    )
    searchResults.value = response.data.map((item: any) => ({
      ...item,
      statusText: item.status === 'fake' ? 'Fake News' : 'Real News',
      statusClass: item.status
    }))
    totalResults.value = response.total
    totalPages.value = response.totalPages
  } catch (err) {
    console.error('搜索失败:', err)
    searchResults.value = []
  }
}

function clearSearch() {
  searchKeyword.value = ''
  isSearching.value = false
  searchResults.value = []
  page.value = 1
  totalResults.value = 0
  totalPages.value = 1
  suggestionPanelVisible.value = false
  if (searchTimer) {
    clearTimeout(searchTimer)
    searchTimer = null
  }
}

function toPrev() { 
  if (page.value > 1) {
    page.value--
    if (isSearching.value) {
      handleSearch()
    }
  }
}

function toNext() { 
  if (page.value < pageCount.value) {
    page.value++
    if (isSearching.value) {
      handleSearch()
    }
  }
}

function goToPage(target: number) {
  if (target === page.value) return
  page.value = target
  if (isSearching.value) {
    handleSearch()
  }
}

function onKeywordInput() {
  if (searchTimer) {
    clearTimeout(searchTimer)
  }
  if (!searchKeyword.value.trim()) {
    isSearching.value = false
    searchResults.value = []
    totalResults.value = 0
    totalPages.value = 1
    return
  }
  searchTimer = window.setTimeout(() => {
    handleSearch(true)
  }, 400)
}

function onSearchFocus() {
  hasSearchFocus.value = true
  suggestionPanelVisible.value = searchSuggestions.value.length > 0
}

function onSearchBlur() {
  hasSearchFocus.value = false
  setTimeout(() => {
    if (!hasSearchFocus.value) {
      suggestionPanelVisible.value = false
    }
  }, 120)
}

function selectSuggestion(topic: string) {
  searchKeyword.value = topic
  suggestionPanelVisible.value = false
  handleSearch(true)
}

function escapeHtml(text: string) {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }
  return text.replace(/[&<>"']/g, (m) => map[m])
}

function highlightText(raw: string | undefined) {
  const text = raw ?? ''
  const keyword = activeKeyword.value
  if (!keyword) return escapeHtml(text)
  const regex = new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
  let lastIndex = 0
  let result = ''
  let match: RegExpExecArray | null
  while ((match = regex.exec(text)) !== null) {
    result += escapeHtml(text.slice(lastIndex, match.index))
    result += `<mark class="bg-warning/40 px-1 rounded">${escapeHtml(match[0])}</mark>`
    lastIndex = match.index + match[0].length
  }
  result += escapeHtml(text.slice(lastIndex))
  return result
}

watch([filterType, selectedCategory, perPage], () => { 
  page.value = 1 
  if (isSearching.value) {
    handleSearch()
  }
})

onMounted(() => {
  newsStore.loadNews()
})

onBeforeUnmount(() => {
  if (searchTimer) {
    clearTimeout(searchTimer)
  }
})
</script>
<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
