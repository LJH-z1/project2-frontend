<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter, RouterView } from 'vue-router'
import Login from './components/Login.vue'

const router = useRouter()
const isLogin = ref(false)
const themeOptions = ['corporate', 'light', 'dark'] as const
const theme = ref<string>(localStorage.getItem('ljw_theme') || themeOptions[0])
const motionEnabled = ref(localStorage.getItem('ljw_motion') !== 'off')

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

const userRole = computed(() => currentUser.value?.role || 'READER')
const isMember = computed(() => userRole.value === 'MEMBER' || userRole.value === 'ADMIN')
const isAdmin = computed(() => userRole.value === 'ADMIN')

const rootClasses = computed(() => [
  'min-h-screen bg-base-200 text-base-content transition-colors duration-300',
  motionEnabled.value ? 'motion-enabled' : 'motion-reduced',
])

const themeLabel = computed(() => theme.value.charAt(0).toUpperCase() + theme.value.slice(1))
const motionLabel = computed(() => (motionEnabled.value ? '动态效果开启' : '动态效果关闭'))

watch(theme, (value) => {
  document.documentElement.setAttribute('data-theme', value)
  localStorage.setItem('ljw_theme', value)
}, { immediate: true })

watch(motionEnabled, (value) => {
  localStorage.setItem('ljw_motion', value ? 'on' : 'off')
})

onMounted(() => {
  isLogin.value = !!localStorage.getItem('login_user')
})

function goProfile() { router.push('/me') }
function goHome() { router.push('/') }
function goSubmit() { router.push('/submit') }
function goAdmin() { router.push('/admin') }

function setTheme(option: string) {
  theme.value = option
}

function doLogout() {
  localStorage.removeItem('login_user')
  localStorage.removeItem('current_user')
  isLogin.value = false
  goHome()
}
</script>

<template>
  <div id="app" :class="rootClasses">
    <header class="sticky top-0 z-20 bg-base-100/95 backdrop-blur shadow">
      <div class="navbar container mx-auto px-4">
        <div class="flex-1">
          <button class="btn btn-ghost normal-case text-xl font-semibold" @click="goHome">
            Social Anti-Fake News System
          </button>
        </div>
        <nav class="flex flex-wrap items-center gap-3">
          <div
            v-if="isLogin"
            class="flex flex-wrap gap-2 rounded-2xl bg-base-100/80 border border-base-200 px-3 py-2 shadow-inner"
          >
            <button class="btn btn-ghost btn-sm" @click="goHome">Home</button>
            <button v-if="isMember" class="btn btn-ghost btn-sm" @click="goSubmit">Submit News</button>
            <button class="btn btn-ghost btn-sm" @click="goProfile">Profile</button>
            <button v-if="isAdmin" class="btn btn-outline btn-info btn-sm" @click="goAdmin">
              Admin Panel
            </button>
            <button class="btn btn-error btn-outline btn-sm" @click="doLogout">Logout</button>
          </div>
          <div class="flex items-center gap-2 rounded-2xl bg-base-100/80 border border-base-200 px-3 py-2 shadow-inner">
            <div class="dropdown dropdown-end">
              <label tabindex="0" class="btn btn-ghost btn-sm gap-2 capitalize bg-base-200/60 border border-base-300">
                Theme · {{ themeLabel }}
              </label>
              <ul tabindex="0" class="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-48">
                <li v-for="option in themeOptions" :key="option">
                  <button class="justify-between" @click="setTheme(option)">
                    <span class="capitalize">{{ option }}</span>
                    <span v-if="theme === option" class="badge badge-primary badge-sm">Active</span>
                  </button>
                </li>
              </ul>
            </div>
            <label
              class="swap swap-rotate btn btn-ghost btn-sm bg-base-200/60 border border-base-300"
              :aria-label="motionLabel"
            >
              <input type="checkbox" v-model="motionEnabled" />
              <span class="swap-on flex items-center gap-1 text-sm">
                ✨ <span>Motion</span>
              </span>
              <span class="swap-off flex items-center gap-1 text-sm">
                🚫 <span>Motion</span>
              </span>
            </label>
          </div>
        </nav>
      </div>
    </header>
    <main class="container mx-auto px-4 py-8">
      <transition name="page" mode="out-in">
        <Login
          v-if="!isLogin"
          key="login-view"
          class="animate-page"
          @login="isLogin = true"
        />
        <RouterView v-else key="app-view" v-slot="{ Component }">
          <component :is="Component" class="animate-page" />
        </RouterView>
      </transition>
    </main>
  </div>
</template>
