<template>
  <section class="relative min-h-screen flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 text-white">
    <!-- 装饰性背景元素 -->
    <div class="absolute inset-0 overflow-hidden">
      <!-- 主要装饰性圆形 -->
      <div class="absolute -top-40 -left-40 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full"></div>
      <div class="absolute top-1/3 -right-40 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full"></div>
      <div class="absolute -bottom-40 left-1/4 w-96 h-96 bg-teal-500/20 blur-3xl rounded-full"></div>
      
      <!-- 网格背景 -->
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtMS42NTYgMC0zIDEuMzQ0LTMgM3MxLjM0NCAzIDMgMyAzLTEuMzQ0IDMtMy0zLTEuMzQ0LTMtM3ptMCAxOGMtMS42NTYgMC0zIDEuMzQ0LTMgM3MxLjM0NCAzIDMgMyAzLTEuMzQ0IDMtMy0zLTEuMzQ0LTMtM3ptLTE4IDBjLTEuNjU2IDAtMyAxLjM0NC0zIDNzMS4zNDQgMyAzIDMgMy0xLjM0NCAzLTMtMy0xLjM0NC0zLTN6bTAgMThjLTEuNjU2IDAtMyAxLjM0NC0zIDNzMS4zNDQgMyAzIDMgMy0xLjM0NCAzLTMtMy0xLjM0NC0zLTN6IiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEiLz48L2c+PC9zdmc+')] opacity-10"></div>
    </div>
    
    <!-- 主容器 -->
    <div class="relative w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl backdrop-blur-sm">
      <!-- 主内容 -->
      <div class="flex flex-col lg:flex-row">
        <!-- 左侧信息面板 -->
        <div class="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-between">
          <!-- 顶部内容 -->
          <div class="space-y-8">
            <!-- 信任层标签 -->
            <div class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm border border-white/20">
              <span class="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Phase II Trust Layer
            </div>
            
            <!-- 标题和描述 -->
            <div class="space-y-4">
              <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
                Your trusted gateway to <span class="text-pink-400">anti fake news</span>
              </h1>
              <p class="text-white/80 text-lg sm:text-xl leading-relaxed max-w-lg">
                Verify stories, vote with evidence, and collaborate with a global community to keep the information ecosystem clean.
              </p>
            </div>
            
            <!-- 特性卡片 -->
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="rounded-2xl bg-white/10 p-5 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-1">
                <p class="text-sm text-white/60 mb-2">Fast onboarding</p>
                <p class="text-xl font-semibold">Register in under 2 mins</p>
              </div>
              <div class="rounded-2xl bg-white/10 p-5 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-1">
                <p class="text-sm text-white/60 mb-2">Admin control</p>
                <p class="text-xl font-semibold">Dedicated login channel</p>
              </div>
            </div>
            
            <!-- 安全特性 -->
            <div class="flex flex-wrap gap-4 text-sm text-white/80">
              <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span class="h-2 w-2 rounded-full bg-green-400"></span>
                End-to-end SSL
              </div>
              <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span class="h-2 w-2 rounded-full bg-blue-400"></span>
                Live vote sync
              </div>
              <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span class="h-2 w-2 rounded-full bg-purple-400"></span>
                Community verified
              </div>
            </div>
          </div>
          
          <!-- 底部提示 -->
          <div class="mt-8 text-sm text-white/70 flex items-start gap-3 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <span class="text-teal-400 font-bold">💡 Tip</span>
            <p>Need admin access? Select "Admin Login" above and use the credentials provided by the system owner.</p>
          </div>
        </div>
        
        <!-- 右侧表单面板 -->
        <div class="w-full lg:w-1/2 bg-white/5 backdrop-blur-md border-t lg:border-t-0 lg:border-l border-white/10 p-8 sm:p-12">
          <div class="max-w-md mx-auto">
            <!-- 卡片容器 -->
            <div class="bg-white/5 backdrop-blur-lg rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl">
              <!-- 标题 -->
              <div class="flex items-center justify-between mb-8">
                <h2 class="text-2xl font-bold text-white">Welcome Back</h2>
                <span class="text-sm text-white/60">Stay informed responsibly</span>
              </div>
              
              <!-- 登录类型切换 -->
              <div v-if="showLogin" class="join join-vertical sm:join-horizontal mb-6 overflow-hidden rounded-xl border border-white/20">
                <button
                  class="btn join-item bg-transparent hover:bg-white/10 text-white border-none transition-all duration-300"
                  :class="{ 'bg-white/20 text-white': loginType === 'user' }"
                  type="button"
                  @click="loginType = 'user'"
                >
                  User Login
                </button>
                <button
                  class="btn join-item bg-transparent hover:bg-white/10 text-white border-none transition-all duration-300"
                  :class="{ 'bg-white/20 text-white': loginType === 'admin' }"
                  type="button"
                  @click="loginType = 'admin'"
                >
                  Admin Login
                </button>
              </div>
              
              <!-- 登录表单 -->
              <form v-if="showLogin" class="space-y-5" @submit.prevent="handleLogin">
                <div class="space-y-1">
                  <label class="block text-sm font-medium text-white/90">Username</label>
                  <div class="relative">
                    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-white/50">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </span>
                    <input
                      v-model="loginUser"
                      class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your username"
                      required
                      :disabled="loading"
                    />
                  </div>
                </div>
                
                <div class="space-y-1">
                  <label class="block text-sm font-medium text-white/90">Password</label>
                  <div class="relative">
                    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-white/50">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </span>
                    <input
                      v-model="loginPwd"
                      class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      placeholder="Password"
                      type="password"
                      required
                      :disabled="loading"
                    />
                  </div>
                </div>
                
                <!-- 登录按钮 -->
                <button 
                  class="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-pink-500/20 disabled:opacity-70 disabled:transform-none disabled:cursor-not-allowed"
                  type="submit" 
                  :disabled="loading"
                >
                  {{ loading ? 'Logging in...' : loginType === 'admin' ? 'Admin Login' : 'User Login' }}
                </button>
                
                <!-- 注册链接 -->
                <button
                  v-if="!loading"
                  type="button"
                  class="w-full text-center text-white/70 hover:text-white transition-colors duration-300"
                  @click="showLogin=false"
                >
                  No account? Register
                </button>
              </form>
              
              <!-- 注册表单 -->
              <form v-else class="space-y-5" @submit.prevent="handleRegister">
                <!-- 用户名 -->
                <div class="space-y-1">
                  <label class="block text-sm font-medium text-white/90">Username</label>
                  <div class="relative">
                    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-white/50">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </span>
                    <input
                      v-model="regUser"
                      class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      placeholder="Create a username"
                      required
                      :disabled="loading"
                    />
                  </div>
                </div>
                
                <!-- 姓名 -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1">
                    <label class="block text-sm font-medium text-white/90">First Name</label>
                    <input
                      v-model="regFirstName"
                      class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      placeholder="First name"
                      required
                      :disabled="loading"
                    />
                  </div>
                  <div class="space-y-1">
                    <label class="block text-sm font-medium text-white/90">Last Name</label>
                    <input
                      v-model="regLastName"
                      class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      placeholder="Last name"
                      required
                      :disabled="loading"
                    />
                  </div>
                </div>
                
                <!-- 邮箱 -->
                <div class="space-y-1">
                  <label class="block text-sm font-medium text-white/90">Email Address</label>
                  <div class="relative">
                    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-white/50">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </span>
                    <input
                      v-model="regEmail"
                      class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      type="email"
                      placeholder="you@example.com"
                      required
                      :disabled="loading"
                    />
                  </div>
                </div>
                
                <!-- 密码 -->
                <div class="space-y-1">
                  <label class="block text-sm font-medium text-white/90">Password</label>
                  <div class="relative">
                    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-white/50">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </span>
                    <input
                      v-model="regPwd"
                      class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      type="password"
                      placeholder="Create a password"
                      required
                      :disabled="loading"
                    />
                  </div>
                </div>
                
                <!-- 头像 -->
                <div class="space-y-1">
                  <label class="block text-sm font-medium text-white/90">Profile Image URL (Optional)</label>
                  <div class="relative">
                    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-white/50">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </span>
                    <input
                      v-model="regProfileImage"
                      class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
                      placeholder="https://"
                      :disabled="loading"
                    />
                  </div>
                </div>
                
                <!-- 注册按钮 -->
                <button 
                  class="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-blue-500/20 disabled:opacity-70 disabled:transform-none disabled:cursor-not-allowed"
                  type="submit" 
                  :disabled="loading"
                >
                  {{ loading ? 'Registering...' : 'Register' }}
                </button>
                
                <!-- 登录链接 -->
                <button
                  v-if="!loading"
                  type="button"
                  class="w-full text-center text-white/70 hover:text-white transition-colors duration-300"
                  @click="showLogin=true"
                >
                  Already have an account? Login
                </button>
              </form>
              
              <!-- 错误消息 -->
              <transition name="fade" mode="out-in">
                <div v-if="msg" class="mt-5 p-4 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-sm" role="alert" aria-live="polite">
                  <span>{{ msg }}</span>
                </div>
              </transition>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { userApi } from '../api/api'

const emit = defineEmits(['login'])
const showLogin = ref(true)
const loginType = ref<'user' | 'admin'>('user')
const loginUser = ref('')
const loginPwd = ref('')
const regUser = ref('')
const regFirstName = ref('')
const regLastName = ref('')
const regEmail = ref('')
const regPwd = ref('')
const regProfileImage = ref('')
const msg = ref('')
const loading = ref(false)

async function handleRegister(){
  if(!regUser.value||!regPwd.value||!regFirstName.value||!regLastName.value||!regEmail.value){
    msg.value='Please fill in all required fields'
    return
  }
  
  loading.value = true
  msg.value = ''
  
  try {
    const result = await userApi.register(
      regUser.value,
      regPwd.value,
      regFirstName.value,
      regLastName.value,
      regEmail.value,
      regProfileImage.value
    )
    if(result.success){
      msg.value = 'Registration successful, please login'
      showLogin.value = true
      regUser.value = ''
      regFirstName.value = ''
      regLastName.value = ''
      regEmail.value = ''
      regPwd.value = ''
      regProfileImage.value = ''
    } else {
      msg.value = result.message || 'Registration failed'
    }
  } catch(err) {
    msg.value = err instanceof Error ? err.message : 'Registration failed, please try again later'
    console.error('Registration failed:', err)
  } finally {
    loading.value = false
  }
}

async function handleLogin(){
  if(!loginUser.value||!loginPwd.value){
    msg.value='Please fill in all fields'
    return
  }
  
  loading.value = true
  msg.value = ''
  
  try {
    const result = await userApi.login(loginUser.value, loginPwd.value)
    if(result.success){
      // 检查登录类型和用户角色是否匹配
      if (loginType.value === 'admin' && result.role !== 'ADMIN') {
        msg.value = 'Access denied. Admin login requires ADMIN role.'
        loading.value = false
        return
      }
      
      localStorage.setItem('login_user', loginUser.value)
      // 保存用户完整信息
      if (result.userId) {
        localStorage.setItem('current_user', JSON.stringify({
          userId: result.userId,
          username: result.username,
          role: result.role,
          firstName: result.firstName,
          lastName: result.lastName,
          email: result.email,
          profileImage: result.profileImage
        }))
      }
      emit('login')
    } else {
      msg.value = result.message || 'Invalid username or password'
    }
  } catch(err) {
    msg.value = err instanceof Error ? err.message : 'Login failed, please try again later'
    console.error('Login failed:', err)
  } finally {
    loading.value = false
  }
}
</script>
<style scoped>
/* 淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* 按钮交互效果 */
.btn {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 输入框聚焦效果 */
input {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 卡片悬停效果 */
.card:hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
