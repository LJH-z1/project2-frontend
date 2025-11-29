# 前端后端连接说明

## 已完成的工作

### 1. 创建API服务层
- **文件**: `src/api/api.ts`
- **功能**: 封装所有后端API调用
- **API地址**: `http://localhost:8080/api`

### 2. 修改Store层
- **newsStore.ts**: 从后端API获取新闻数据，支持异步加载
- **commentStore.ts**: 从后端API获取和保存评论数据

### 3. 修改组件层
- **Login.vue**: 使用后端API进行用户注册和登录
- **Profile.vue**: 从后端API获取用户评论统计和最近评论
- **NewsDetail.vue**: 使用后端API添加评论和获取新闻详情
- **NewsList.vue**: 自动使用更新后的store，无需修改

## 启动步骤

### 1. 启动后端服务
```bash
cd D:\back
# 启动数据库
docker-compose up -d
# 启动Spring Boot应用
mvn spring-boot:run
```

后端服务地址: `http://localhost:8080`

### 2. 启动前端服务
```bash
cd D:\fns
npm run dev
```

前端服务地址: `http://localhost:5173` (Vite默认端口)

## API端点映射

### 用户相关
- 注册: `POST /api/users/register`
- 登录: `POST /api/users/login`

### 新闻相关
- 获取新闻列表: `GET /api/news?filterType=all&category=all&page=1&perPage=10`
- 获取新闻详情: `GET /api/news/{id}`
- 获取分类: `GET /api/news/categories`

### 评论相关
- 获取评论列表: `GET /api/comments/news/{newsId}?page=1&perPage=5`
- 添加评论: `POST /api/comments`
- 获取投票统计: `GET /api/comments/news/{newsId}/stats`
- 获取用户评论: `GET /api/comments/user/{username}?limit=5`

## 注意事项

1. **CORS配置**: 后端已配置允许所有来源的跨域请求
2. **数据初始化**: 后端启动时会自动插入15条新闻和3条预设评论
3. **异步处理**: 所有API调用都是异步的，组件中已添加loading状态
4. **错误处理**: 所有API调用都包含错误处理，失败时会显示错误信息

## 测试建议

1. 先启动后端服务，确保数据库连接正常
2. 启动前端服务，检查是否能正常加载新闻列表
3. 测试用户注册和登录功能
4. 测试添加评论功能
5. 测试个人资料页面

## 故障排查

如果遇到连接问题：

1. **检查后端是否运行**: 访问 `http://localhost:8080/api/news` 应该返回JSON数据
2. **检查数据库**: 确保Docker容器正在运行 `docker ps`
3. **检查CORS**: 浏览器控制台查看是否有CORS错误
4. **检查网络**: 确保前端能访问 `http://localhost:8080`

