# SpreadJS 数据填报系统

基于 [SpreadJS](https://www.grapecity.com.cn/developer/spreadjs) 打造的在线表格数据填报与汇总演示系统。管理员可以设计模板、下发任务、查看汇总并生成分析报表，普通用户在桌面或手机端完成数据填报。

## 功能特性

- **模板预览与在线设计**：使用 SpreadJS Designer 在线编辑表格模板，支持数据绑定、公式、单元格类型等完整能力。
- **数据填报**：支持撤销 / 回退、上一步 / 下一步、移动端沉浸式填写等多种录入辅助能力。
- **移动端填报**：生成二维码，手机扫码即可打开适配移动端的填报表单。
- **任务下发**：选择指定的填报人下发任务，并实时查看每个人的填报状态。
- **数据汇总**：自动汇总同一模板下所有用户的填报数据，并以表格形式展示。
- **报表分析**：基于汇总数据创建报表工作表（Report Sheet）进行进一步分析。
- **本地持久化**：模板、填报数据、报表均通过 `localforage` 保存在浏览器本地，无需后端服务即可完整体验。
- **新手引导**：内置基于 `driver.js` 的分步操作引导。

系统内置四类业务模板：金融指标补录、人员信息统计、实验室数据采集，以及自定义设计。

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | Vue 3（组合式 API） |
| 构建 | Vite 4 |
| 路由 | Vue Router 4（Hash 模式） |
| UI 组件 | Element Plus |
| 表格控件 | SpreadJS 19.2.3（CDN 引入） |
| 本地存储 | localforage |
| 其他 | qrcode、driver.js、pako |

## 快速开始

> 环境要求：Node.js 16 及以上。

```bash
# 安装依赖
npm install

# 启动开发服务器（默认端口 9000，会自动打开浏览器）
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

也可以使用 yarn：

```bash
yarn
yarn dev
```

## 使用流程

| 步骤 | 路由 | 说明 |
| --- | --- | --- |
| 模板预览 | `/preview` | 管理员在此设计 / 预览模板，并可通过 Ribbon 上的「填报命令」按钮保存模板、下发任务、查看汇总、生成报表。 |
| 数据填报 | `/fill` | 普通用户填写数据并保存。 |
| 数据汇总 | `/summary` | 查看当前模板下所有用户的填报数据。 |
| 报表分析 | `/report` | 基于汇总数据创建报表。 |
| 移动端填报 | `/mobileFill` | 由填报页的「在移动端填报」二维码进入，界面针对手机适配。 |

默认用户池定义在 `src/config/baseSetting.js` 中，包含「管理员」及若干普通填报用户。

## 目录结构

```
data-submit-spreadjs/
├── index.html                 # 入口 HTML，CDN 引入 SpreadJS 及授权信息
├── vite.config.js             # Vite 配置（别名、按需引入、生产 base）
├── deploy.md                  # 版本升级部署说明
└── src/
    ├── main.js                # 应用入口
    ├── style.css              # 全局样式
    ├── App.vue
    ├── router/                # 路由配置
    ├── views/
    │   ├── PcView.vue         # 桌面端整体布局（侧边栏 + 步骤条 + 内容区）
    │   ├── MobileView.vue     # 移动端布局
    │   ├── CommonHeader.vue   # 顶部品牌导航栏
    │   ├── AsideMenu.vue      # 左侧业务模板菜单
    │   ├── StepMenu.vue       # 顶部流程步骤条
    │   └── video.vue          # 操作视频页
    ├── components/
    │   ├── OnlineDesigner.vue # 模板预览 / 在线设计
    │   ├── SpreadDataFill.vue # 数据填报
    │   ├── SummaryList.vue    # 数据汇总
    │   ├── Report.vue         # 报表分析
    │   └── commonDialog.vue   # 通用提示弹窗
    ├── config/                # 业务类型、流程步骤、用户池等基础配置
    ├── models/                # 模板与记录的存储模型
    └── utils/                 # 模板加载、数据存取、引导等工具
```

## 分支说明

仓库主要包含两个分支，区别仅在于 SpreadJS 的引入方式：

- **main（当前维护分支）**：通过 CDN 引入 SpreadJS，将 `GC` 挂载到全局使用。打包体积更小、加载更快，是本仓库的主线。
- **dev**：通过 `import` 方式引入 SpreadJS，会被打进构建产物，体积更大、加载相对较慢。

日常开发与发布以 `main` 分支为准。

## 版本升级与部署

升级 SpreadJS 版本时需要同步修改两处，否则可能出现样式或缓存数据不匹配：

1. `index.html` 中所有 SpreadJS 的 CDN 链接（样式、脚本、授权）。
2. `src/utils/common.js` 中 `setVersion()` 里的版本号，版本变化后会自动清理浏览器本地缓存数据。

生产环境构建时，`vite.config.js` 会根据 `NODE_ENV=production` 将资源基路径设置为 `/spreadjs/demos/cases`，可在此基础上按实际部署路径调整。

## 说明

- 所有模板、填报、报表数据均保存在浏览器本地（localforage），清理浏览器站点数据会导致数据丢失。
- 项目中的 SpreadJS 授权信息仅供演示学习使用。
