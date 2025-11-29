<template>
  <section class="space-y-10">
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white shadow-2xl">
      <div class="absolute inset-0 opacity-40">
        <div class="w-72 h-72 bg-indigo-500/40 blur-3xl rounded-full absolute -10 -10"></div>
        <div class="w-72 h-72 bg-sky-400/30 blur-[120px] rounded-full absolute bottom-0 right-0"></div>
      </div>
      <div class="relative grid gap-8 p-10 lg:grid-cols-[3fr_2fr]">
        <div class="space-y-4">
          <p class="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-sm font-semibold">
            Member Contribution Portal
            <span class="badge badge-outline badge-success">Live</span>
          </p>
          <h1 class="text-4xl font-extrabold leading-tight">
            Surface suspicious stories with validated intel
          </h1>
          <p class="text-white/80">
            Break down the facts, attach context, and help investigators accelerate verification. Structured submissions speed up the anti-fake workflow.
          </p>
        </div>
        <div class="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur space-y-4">
          <div class="flex items-center justify-between text-sm uppercase tracking-[0.3em] text-white/70">
            <span>Completion</span>
            <span>{{ progressValue }}%</span>
          </div>
          <progress class="progress progress-info w-full" :value="progressValue" max="100"></progress>
          <ul class="steps steps-vertical lg:steps-horizontal text-xs">
            <li
              v-for="step in steps"
              :key="step.label"
              class="step"
              :class="{ 'step-info': step.done }"
            >
              {{ step.label }}
            </li>
          </ul>
          <div class="text-sm text-white/70">
            {{ remainingHint }}
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div class="card bg-base-100 border border-base-200 shadow-xl">
        <div class="card-body space-y-6">
          <div class="flex flex-col gap-2">
            <p class="badge badge-outline w-fit">Structured Submission</p>
            <h2 class="card-title text-3xl">Submit News</h2>
            <p class="text-base-content/70">
              Required fields ensure your report contains enough signal for the verification team.
            </p>
          </div>

          <div v-if="!isMember" class="alert alert-error flex-col items-start gap-3">
            <p class="font-medium">
              Access restricted · Only MEMBER / ADMIN may submit. Current role: {{ currentRole }}
            </p>
            <router-link to="/">
              <button class="btn btn-outline btn-sm">Back to Home</button>
            </router-link>
          </div>

          <form v-else class="space-y-6" @submit.prevent="handleSubmit">
            <div class="grid gap-4 md:grid-cols-2">
              <label class="form-control md:col-span-2">
                <span class="label-text font-semibold">News Topic *</span>
                <input
                  v-model="form.topic"
                  class="input input-bordered"
                  placeholder="Headline for this report"
                  maxlength="200"
                  required
                />
                <span class="label-text-alt text-base-content/50">
                  Up to 200 characters · clear, neutral language
                </span>
              </label>
              <label class="form-control">
                <span class="label-text font-semibold">Reporter *</span>
                <input
                  v-model="form.reporter"
                  class="input input-bordered"
                  placeholder="Reporter or source name"
                  maxlength="50"
                  required
                />
              </label>
              <label class="form-control">
                <span class="label-text font-semibold">Category *</span>
                <select v-model="form.category" class="select select-bordered" required>
                  <option value="">Select Category</option>
                  <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
                </select>
              </label>
            </div>

            <label class="form-control">
              <div class="flex items-center justify-between">
                <span class="label-text font-semibold">Short Detail *</span>
                <span class="text-xs text-base-content/60">{{ shortDetailCount }}/500</span>
              </div>
              <textarea
                v-model="form.shortDetail"
                class="textarea textarea-bordered"
                placeholder="Condensed summary for readers (max 500 characters)"
                maxlength="500"
                rows="3"
                required
              ></textarea>
            </label>

            <label class="form-control">
              <div class="flex items-center justify-between">
                <span class="label-text font-semibold">Full Detail *</span>
                <span class="text-xs text-base-content/60">{{ detailCount }} chars</span>
              </div>
              <textarea
                v-model="form.detail"
                class="textarea textarea-bordered min-h-[180px]"
                placeholder="Provide full timeline, links, screenshots, eyewitness info..."
                rows="6"
                required
              ></textarea>
            </label>

            <div class="space-y-3">
              <label class="form-control">
                <span class="label-text font-semibold">News Image (optional)</span>
                <div class="grid gap-3 sm:grid-cols-2">
                  <div class="space-y-2">
                    <input
                      v-model="form.imgUrl"
                      class="input input-bordered"
                      placeholder="https:// (paste image link)"
                      type="url"
                    />
                    <span class="label-text-alt text-base-content/60">
                      Paste a remote URL if already hosted.
                    </span>
                  </div>
                  <div class="space-y-2">
                    <input
                      ref="imageFileInput"
                      type="file"
                      accept="image/*"
                      class="file-input file-input-bordered w-full"
                      @change="handleImageFileChange"
                    />
                    <span class="label-text-alt text-base-content/60">
                      Or upload a local image (max 3MB). It will be embedded automatically.
                    </span>
                  </div>
                </div>
              </label>
              <div v-if="imageUploadName || imageUploadError" class="flex flex-wrap items-center gap-3 text-sm">
                <span v-if="imageUploadName" class="badge badge-success badge-outline">
                  {{ imageUploadName }}
                </span>
                <span v-if="imageUploadError" class="text-error">{{ imageUploadError }}</span>
                <button v-if="imageUploadName" class="btn btn-ghost btn-xs" type="button" @click="clearImageFile">
                  Clear upload
                </button>
              </div>
            </div>

            <div class="flex flex-wrap gap-3">
              <button class="btn btn-primary min-w-[160px]" type="submit" :disabled="submitting || !isFormValid">
                {{ submitting ? 'Submitting...' : 'Submit News' }}
              </button>
              <button class="btn btn-ghost" type="button" @click="resetForm" :disabled="submitting">
                Reset
              </button>
              <router-link to="/">
                <button class="btn btn-outline" type="button">Cancel</button>
              </router-link>
            </div>

            <div
              v-if="message"
              class="alert"
              :class="messageType === 'success' ? 'alert-success' : 'alert-error'"
              role="status"
            >
              {{ message }}
            </div>
          </form>
        </div>
      </div>

      <aside class="space-y-6">
        <div class="card bg-base-100 border border-base-200 shadow-lg">
          <div class="card-body space-y-4">
            <h3 class="card-title text-xl">Submission Checklist</h3>
            <ul class="space-y-3 text-sm text-base-content/70">
              <li class="flex items-center gap-2">
                <span class="badge badge-success badge-outline"></span>
                Include verifiable names or locations
              </li>
              <li class="flex items-center gap-2">
                <span class="badge badge-info badge-outline"></span>
                Distinguish facts from opinions
              </li>
              <li class="flex items-center gap-2">
                <span class="badge badge-warning badge-outline"></span>
                Mention original source links if available
              </li>
              <li class="flex items-center gap-2">
                <span class="badge badge-neutral badge-outline"></span>
                Provide at least one visual if possible
              </li>
            </ul>
          </div>
        </div>

        <div class="card bg-base-100 border border-base-200 shadow-lg">
          <div class="card-body space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="card-title text-xl">Cover Preview</h3>
              <span class="badge badge-outline">{{ form.imgUrl ? 'Live' : 'Awaiting image' }}</span>
            </div>
            <div class="overflow-hidden rounded-2xl border border-dashed border-base-300">
              <img
                v-if="form.imgUrl"
                :src="form.imgUrl"
                alt="News cover preview"
                class="h-48 w-full object-cover"
              />
              <div v-else class="flex h-48 items-center justify-center text-base-content/50">
                Add an image URL to preview it here
              </div>
            </div>
            <p class="text-sm text-base-content/70">
              The first image helps visual reviewers quickly categorize your submission.
            </p>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { newsApi } from '../api/api'
import { useNewsStore } from '../stores/newsStore'

const router = useRouter()
const newsStore = useNewsStore()

const form = ref({
  topic: '',
  shortDetail: '',
  detail: '',
  reporter: '',
  imgUrl: '',
  category: ''
})

const categories = ref<string[]>([])
const submitting = ref(false)
const message = ref('')
const messageType = ref<'success' | 'error'>('success')
const imageUploadName = ref('')
const imageUploadError = ref('')
const imageFileInput = ref<HTMLInputElement | null>(null)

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

const isMember = computed(() => {
  return currentRole.value === 'MEMBER' || currentRole.value === 'ADMIN'
})

const requiredFields = ['topic', 'shortDetail', 'detail', 'reporter', 'category'] as const

const filledFields = computed(() => {
  return requiredFields.filter((field) => Boolean(form.value[field]))
})

const progressValue = computed(() => Math.round((filledFields.value.length / requiredFields.length) * 100))

const steps = computed(() => [
  { label: 'Context', done: Boolean(form.value.topic && form.value.reporter) },
  { label: 'Details', done: Boolean(form.value.shortDetail && form.value.detail) },
  { label: 'Category', done: Boolean(form.value.category) },
  { label: 'Assets', done: Boolean(form.value.imgUrl) },
])

const remainingHint = computed(() => {
  if (filledFields.value.length === requiredFields.length) {
    return 'All required sections complete. Review once more before submitting.'
  }
  const missing = requiredFields.filter((field) => !form.value[field])
  return `Still missing: ${missing.join(', ')}`
})

const shortDetailCount = computed(() => form.value.shortDetail.length)
const detailCount = computed(() => form.value.detail.length)
const isFormValid = computed(() => filledFields.value.length === requiredFields.length)

onMounted(async () => {
  categories.value = await newsStore.getAllCategories()
  if (!isMember.value) {
    message.value = 'You do not have permission to submit news'
    messageType.value = 'error'
  }
})

async function handleSubmit() {
  if (!isMember.value) {
    message.value = 'You do not have permission to submit news'
    messageType.value = 'error'
    return
  }

  if (!form.value.topic || !form.value.shortDetail || !form.value.detail || !form.value.reporter || !form.value.category) {
    message.value = 'Please fill in all required fields'
    messageType.value = 'error'
    return
  }

  submitting.value = true
  message.value = ''

  try {
    const submitterId = currentUser.value?.userId || currentUser.value?.id
    if (!submitterId) {
      throw new Error('Unable to get user ID, please login again')
    }

    const result = await newsApi.createNews(
      form.value.topic,
      form.value.shortDetail,
      form.value.detail,
      form.value.reporter,
      form.value.imgUrl || '',
      form.value.category,
      submitterId
    )

    if (result.success) {
      message.value = 'News submitted successfully!'
      messageType.value = 'success'
      resetForm()
      await newsStore.loadNews()
      setTimeout(() => {
        router.push('/')
      }, 2000)
    } else {
      message.value = result.message || 'Submission failed'
      messageType.value = 'error'
    }
  } catch (err) {
    message.value = err instanceof Error ? err.message : 'Submission failed, please try again later'
    messageType.value = 'error'
    console.error('Submit news failed:', err)
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  form.value = {
    topic: '',
    shortDetail: '',
    detail: '',
    reporter: '',
    imgUrl: '',
    category: ''
  }
  imageUploadName.value = ''
  imageUploadError.value = ''
  if (imageFileInput.value) {
    imageFileInput.value.value = ''
  }
}

function handleImageFileChange(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) {
    return
  }
  imageUploadError.value = ''
  if (!file.type.startsWith('image/')) {
    imageUploadError.value = 'Only image files are allowed'
    target.value = ''
    return
  }
  const maxSize = 3 * 1024 * 1024
  if (file.size > maxSize) {
    imageUploadError.value = 'Image too large (max 3MB)'
    target.value = ''
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    form.value.imgUrl = reader.result as string
    imageUploadName.value = file.name
  }
  reader.onerror = () => {
    imageUploadError.value = 'Failed to read image, please try again'
    target.value = ''
  }
  reader.readAsDataURL(file)
}

function clearImageFile() {
  form.value.imgUrl = ''
  imageUploadName.value = ''
  if (imageFileInput.value) {
    imageFileInput.value.value = ''
  }
}
</script>

<style scoped>
</style>

