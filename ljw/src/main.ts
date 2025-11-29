import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import 'nprogress/nprogress.css'//use nprogress 展示进度条
import App from './App.vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import NewsList from './components/NewsList.vue'
import NewsDetail from './components/NewsDetail.vue'
import Profile from './components/Profile.vue'
import SubmitNews from './components/SubmitNews.vue'
import AdminPanel from './components/AdminPanel.vue'
import NProgress from 'nprogress'

const routes = [
  { path: '/', component: NewsList },
  { path: '/news/:id', component: NewsDetail, props:true },
  { path: '/me', component: Profile },
  { path: '/submit', component: SubmitNews },
  { path: '/admin', component: AdminPanel },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// 配置 NProgress
NProgress.configure({ 
  showSpinner: false,
  easing: 'ease',
  speed: 500,
  minimum: 0.08
})

// 路由导航守卫 - 显示进度条和权限检查
router.beforeEach((to, _from, next) => {
  NProgress.start()
  
  // 检查是否需要登录
  const isLogin = !!localStorage.getItem('login_user')
  if (!isLogin && to.path !== '/') {
    // 未登录，重定向到首页（会显示登录页面）
    next('/')
    return
  }
  
  // 检查管理员权限
  if (to.path === '/admin') {
    const userStr = localStorage.getItem('current_user')
    if (userStr) {
      try {
        const user = JSON.parse(userStr)
        if (user.role !== 'ADMIN') {
          // 不是管理员，重定向到首页
          alert('Access denied. Admin login required.')
          next('/')
          return
        }
      } catch {
        next('/')
        return
      }
    } else {
      next('/')
      return
    }
  }
  
  // 检查Member权限（提交新闻）
  if (to.path === '/submit') {
    const userStr = localStorage.getItem('current_user')
    if (userStr) {
      try {
        const user = JSON.parse(userStr)
        if (user.role !== 'MEMBER' && user.role !== 'ADMIN') {
          alert('Access denied. Member role required to submit news.')
          next('/')
          return
        }
      } catch {
        next('/')
        return
      }
    } else {
      next('/')
      return
    }
  }
  
  next()
})

router.afterEach(() => {
  NProgress.done()
})

const pinia = createPinia()
createApp(App).use(pinia).use(router).mount('#app')
