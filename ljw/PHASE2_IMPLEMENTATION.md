# Phase II 实现总结

## 已完成的后端功能

### 1. 数据库实体扩展
- ✅ **User实体**: 添加了firstName, lastName, email, profileImage, role字段
- ✅ **News实体**: 添加了submitterId, isDeleted字段
- ✅ **用户角色**: READER（读者）、MEMBER（成员）、ADMIN（管理员）

### 2. API端点

#### 用户相关 (`/api/users`)
- ✅ `POST /register` - 注册（支持姓名、姓氏、邮箱、头像）
- ✅ `POST /login` - 登录（返回用户信息和角色）
- ✅ `GET /` - 获取所有用户（管理员）
- ✅ `GET /{id}` - 获取用户信息
- ✅ `PUT /{id}/role` - 更新用户角色（管理员）

#### 新闻相关 (`/api/news`)
- ✅ `GET /` - 获取新闻列表（支持筛选、分页）
- ✅ `GET /{id}` - 获取新闻详情
- ✅ `GET /categories` - 获取所有分类
- ✅ `GET /search` - 搜索新闻（按关键词、状态）
- ✅ `POST /` - 提交新闻（Member角色）
- ✅ `DELETE /{id}` - 删除新闻（管理员，软删除）

#### 评论相关 (`/api/comments`)
- ✅ `GET /news/{newsId}` - 获取评论列表（分页）
- ✅ `POST /` - 添加评论
- ✅ `GET /news/{newsId}/stats` - 获取投票统计
- ✅ `GET /user/{username}` - 获取用户评论
- ✅ `DELETE /{id}` - 删除评论（管理员，删除后重新计算投票）

### 3. 业务逻辑
- ✅ 新闻软删除（isDeleted标记）
- ✅ 删除评论后自动重新计算投票
- ✅ 搜索功能（按主题、短详情、举报人）
- ✅ 角色权限控制（Reader/Member/Admin）

## 已完成的前端功能

### 1. API服务层 (`src/api/api.ts`)
- ✅ 扩展了所有API调用方法
- ✅ 添加了用户管理API
- ✅ 添加了搜索、创建、删除新闻API
- ✅ 添加了删除评论API

### 2. 组件更新
- ✅ **Login.vue**: 更新注册表单，支持姓名、姓氏、邮箱、头像

## 待完成的前端功能

### 1. 新闻列表页面 (`NewsList.vue`)
- ⏳ 添加搜索框
- ⏳ 显示搜索结果

### 2. 提交新闻页面（新建组件）
- ⏳ 创建 `SubmitNews.vue` 组件
- ⏳ 只有MEMBER角色可以访问
- ⏳ 表单包含：主题、短详情、详情、举报人、图片、分类

### 3. 管理员面板（新建组件）
- ⏳ 创建 `AdminPanel.vue` 组件
- ⏳ 用户管理：查看所有用户，修改用户角色
- ⏳ 新闻管理：删除新闻
- ⏳ 评论管理：删除不当评论

### 4. 路由更新
- ⏳ 添加提交新闻路由（仅MEMBER可访问）
- ⏳ 添加管理员面板路由（仅ADMIN可访问）

### 5. 权限控制
- ⏳ 在App.vue中根据用户角色显示不同菜单
- ⏳ 路由守卫：检查用户角色权限

### 6. 用户信息存储
- ⏳ 登录后存储用户完整信息（包括角色）
- ⏳ 在需要的地方使用用户角色进行权限判断

## 使用说明

### 启动后端
```bash
cd D:\back
docker-compose up -d  # 启动数据库
mvn spring-boot:run   # 启动后端
```

### 启动前端
```bash
cd d:\fns
npm run dev
```

### 测试数据
后端启动时会自动创建15条新闻和3条预设评论。

### 创建管理员账号
需要在数据库中手动设置一个用户的role为ADMIN，或者通过API：
```bash
PUT /api/users/{userId}/role
Body: { "role": "ADMIN" }
```

## 下一步工作

1. 完成前端搜索功能
2. 创建提交新闻组件
3. 创建管理员面板组件
4. 添加路由和权限控制
5. 测试所有功能

