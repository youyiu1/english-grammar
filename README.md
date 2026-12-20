# 词句视界 · Word Atlas

江西专升本英语（公共课）语法与词汇学习页 —— 一个纯静态、无需构建的单页网站。

打开 [`index.html`](index.html) 即可使用（也可以直接打开 [`docs/english-grammar-standalone.html`](docs/english-grammar-standalone.html) —— 把所有内容打包在一张 HTML 里，可离线、可单文件分享）。

![页面预览](docs/screenshots/01-home.png)

## ✨ 内容一览

| 板块 | 内容 |
| --- | --- |
| **单词** | 4,287 个专升本英语单词（完整词义，无音标）· 58 组词族速记 · 8 张词族思维导图 · A–Z 字母索引 |
| **词变形** | 179 个不规则动词表（原形 → 过去式 → 过去分词，可筛 AAA/ABB/ABC/特殊）· -ed / -ing / -s 规则 · 名词复数 / 比较级 / 数词 / 代词五格 |
| **词法** | 十大词类（名、代、形、副、动、数、冠、介、连、叹）· 词性判断四步法 · 构词法 |
| **句子成分** | 主语 · 谓语 · 宾语 · 表语 · 定语 · 状语 · 补语 · 同位语 + 五种基本句型 + 小词 |
| **时态** | 16 种时态（4 时间 × 4 状态）· 时态总表 · 每个时态的「为什么」讲解 |
| **易错对比** | 6 组高频易错（一般过去时 vs 现在完成时、for vs since……） |
| **语法小测** | 60 题题库（5 组 × 12 题），做完一组自动换下一组；点选项即出对错 + 解析 |

每个知识点都有 **专业术语 + 通俗说法**，并附 5–6 个简单例句；全部例句共 **213** 条。

## 🧭 使用方式

- 顶部导航标签切换页面：**总览 / 单词 / 词变形 / 词法 / 句子成分 / 时态 / 易错对比 / 小测**
- 导航栏右侧 **☀ 白 / ☾ 黑** 按钮：切换白色主题与原来的黑色主题（记忆到 localStorage）
- 顶部搜索框搜知识点、单词或词义（如 `abandon`、`现在完成时`）
- 单词页字母索引、展开全部/收起全部、本页筛选
- 不规则动词表可按类型（AAA / ABB / ABC / 特殊）筛选
- 右上角滚动进度条 + 返回顶部

## 📁 目录结构

```
english-grammar/
├── index.html                 页面结构
├── assets/
│   ├── style.css              全部样式（深色主题）
│   └── app.js                 渲染 + 分页切换 + 搜索 + 小测
├── data/
│   └── vocab.js               4,287 单词 / 179 不规则动词 / 词族 / 变形表
├── docs/
│   ├── english-grammar-standalone.html  单文件版（可单独下载分享）
│   └── content-validation.md            内容正确性校验报告
├── README.md
├── LICENSE
└── .gitignore
```

## 🚀 本地预览

无需安装任何依赖，直接双击 `index.html`，或者：

```bash
npx serve .
# 或
python -m http.server 8080
```

## 🌐 部署到 GitHub Pages

1. 在 GitHub 新建仓库并推送本目录
2. 仓库 **Settings → Pages** → Source 选 `Deploy from a branch`，分支 `main`，目录 `/ (root)`
3. 打开 `https://<用户名>.github.io/<仓库名>/` 即可（入口是 `index.html`）

## 📊 数据来源

- 单词表：公开的《星火专升本英语词汇必背》词表，对照江西专升本考纲「3500 个左右常用词」的要求整理
- 不规则动词：以考纲词表中的 179 个不规则动词为准，逐条核对 原形 → 过去式 → 过去分词
- 语法知识点：按江西省专升本《英语》考试大纲考点组织

内容正确性校验记录见 [`docs/content-validation.md`](docs/content-validation.md)。

## ⚠️ 说明

- 纯原生 HTML / CSS / JavaScript，无框架、无构建步骤、无外部请求
- 内容仅供复习参考，考试以官方大纲和教材为准

## License

MIT — 见 [LICENSE](LICENSE)
