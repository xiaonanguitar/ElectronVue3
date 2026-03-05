# Electron Vue3 桌面应用

基于 Electron + Vue3 + Vite + TypeScript 的桌面应用程序模板。

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **语言**: TypeScript
- **状态管理**: Pinia
- **UI组件库**: Element Plus
- **样式**: SCSS
- **路由**: Vue Router
- **桌面框架**: Electron
- **打包工具**: electron-builder

## 项目结构

```
electron-vue3-app/
├── electron/                 # Electron 主进程代码
│   ├── main.ts              # 主进程入口
│   └── preload.ts           # 预加载脚本
├── src/                     # Vue3 源代码
│   ├── components/          # 公共组件
│   ├── views/               # 页面组件
│   │   ├── Home.vue         # 首页
│   │   └── Todo.vue         # 待办事项页面
│   ├── stores/              # Pinia 状态管理
│   │   └── todo.ts          # 待办事项 store
│   ├── router/              # Vue Router 配置
│   │   └── index.ts         # 路由定义
│   ├── styles/              # 样式文件
│   │   ├── variables.scss   # 变量定义
│   │   └── main.scss        # 全局样式
│   ├── types/               # 类型定义
│   ├── App.vue              # 根组件
│   └── main.ts              # Vue 入口
├── index.html               # HTML 入口
├── vite.config.ts           # Vite 配置
├── tsconfig.json            # TypeScript 配置
└── package.json             # 项目配置
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

启动开发服务器，Electron 应用会自动启动：

```bash
npm run dev
```

### 生产构建

构建 Vue 应用并打包为桌面应用：

```bash
npm run electron:build
```

### 构建预览

仅构建 Vue 应用（不打包）：

```bash
npm run build:vite
```

## 功能特性

### 路由示例

项目包含两个路由页面：

1. **首页** (`/`) - 展示技术栈信息和项目特点
2. **待办事项** (`/todo`) - 完整的 TodoList 功能

### 待办事项功能

- 添加新的待办事项
- 标记事项为已完成/进行中
- 删除待办事项
- 清除所有已完成事项
- 查看全部/进行中/已完成的筛选

### 状态管理

使用 Pinia 进行状态管理，Todo store 位于 `src/stores/todo.ts`。

### 样式

- 使用 SCSS 预处理
- 全局变量定义在 `src/styles/variables.scss`
- 支持 CSS 变量和 SCSS 混入

## 注意事项

1. **Windows 用户**: 首次安装可能需要配置 Electron 镜像，详见 `.npmrc`
2. **开发模式**: `npm run dev` 会同时启动 Vite 开发服务器和 Electron 应用
3. **打包**: 生产构建会生成 Windows 安装包 (`release` 目录)

## 许可证

MIT
