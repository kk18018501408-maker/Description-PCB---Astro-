# 字体系统使用指南

## 概述

本字体系统按照世界顶尖网站标准设计，参考了 Apple、Google、Stripe、Vercel、Linear 等公司的最佳实践。系统包含完整的字体选择策略、层级结构、响应式规则和加载优化方案。

---

## 1. 字体选择策略

### 1.1 主字体

| 用途 | 字体名称 | 选择依据 |
|------|----------|----------|
| 英文正文 | **Inter** | 专为屏幕阅读优化，高 x-height，深色背景下可读性极佳 |
| 英文展示 | **Plus Jakarta Sans** | 几何无衬线体，现代感强，适合标题和品牌展示 |
| 中文正文 | **PingFang SC** | Apple 系统原生，渲染质量最高 |
| 中文备选 | **Noto Sans SC** | Google 开源，跨平台一致性好 |
| 等宽字体 | **JetBrains Mono** | 专为开发者设计，区分度高 |

### 1.2 字体回退链

```css
/* 展示字体 */
font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 
             'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 
             'Noto Sans SC', sans-serif;

/* 正文字体 */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 
             'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 
             'Noto Sans SC', sans-serif;

/* 等宽字体 */
font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', Consolas, monospace;
```

---

## 2. 字体层级结构

### 2.1 层级分类

| 层级 | 用途 | 字号范围 | 字重 | 行高 |
|------|------|----------|------|------|
| **Display** | Hero 区域、大型标题 | 2.5rem - 4.5rem | 500 | 1.1 |
| **Heading** | 页面标题、章节标题 | 1.25rem - 2.5rem | 600 | 1.2 |
| **Body** | 文章内容、描述文字 | 0.875rem - 1.125rem | 400 | 1.6 |
| **Auxiliary** | 标签、说明、提示 | 0.625rem - 0.875rem | 500 | 1.4 |

### 2.2 使用示例

```html
<!-- 展示级 -->
<h1 class="t-display-2xl">大型展示标题</h1>
<h1 class="t-display-xl">展示标题</h1>
<h1 class="t-display-lg">小型展示标题</h1>

<!-- 标题级 -->
<h1 class="t-h1">一级标题</h1>
<h2 class="t-h2">二级标题</h2>
<h3 class="t-h3">三级标题</h3>
<h4 class="t-h4">四级标题</h4>
<h5 class="t-h5">五级标题</h5>
<h6 class="t-h6">六级标题</h6>

<!-- 正文级 -->
<p class="t-body-lg">大号正文</p>
<p class="t-body">正文内容</p>
<p class="t-body-sm">小号正文</p>

<!-- 辅助级 -->
<span class="t-label">标签文字</span>
<span class="t-caption">说明文字</span>
<span class="t-overline">顶部标注</span>

<!-- 特殊用途 -->
<code class="t-code">代码文字</code>
<button class="t-button">按钮文字</button>
<nav class="t-nav">导航文字</nav>
```

---

## 3. 响应式字体规则

### 3.1 流体排版

系统使用 CSS `clamp()` 函数实现流体排版，字体大小会根据视口宽度自动调整：

```css
/* 展示标题 */
font-size: clamp(2.5rem, 5vw + 1rem, 4.5rem);

/* 一级标题 */
font-size: clamp(1.75rem, 3vw + 0.5rem, 2.5rem);

/* 正文 */
font-size: clamp(0.9375rem, 0.75vw + 0.25rem, 1rem);
```

### 3.2 响应式断点

| 断点 | 宽度范围 | 特点 |
|------|----------|------|
| Desktop | > 1024px | 完整字体大小 |
| Tablet | 768px - 1024px | 中等缩放 |
| Mobile | 480px - 768px | 适度缩放，增加行高 |
| Small Mobile | < 480px | 最小缩放，优化可读性 |

### 3.3 使用响应式变量

```css
.my-title {
  font-size: var(--font-size-h1-responsive);
}

.my-body {
  font-size: var(--font-size-body-responsive);
}
```

---

## 4. 行高与字间距规范

### 4.1 行高规范

| 用途 | 行高值 | CSS 变量 |
|------|--------|----------|
| 展示标题 | 1.1 | `--line-height-display` |
| 普通标题 | 1.2 | `--line-height-heading` |
| 副标题 | 1.3 | `--line-height-subheading` |
| 正文 | 1.6 | `--line-height-body` |
| 说明文字 | 1.4 | `--line-height-caption` |
| 代码 | 1.7 | `--line-height-code` |

### 4.2 字间距规范

| 用途 | 字间距 | CSS 变量 |
|------|--------|----------|
| 展示标题 | -0.02em | `--letter-spacing-display` |
| 普通标题 | -0.01em | `--letter-spacing-heading` |
| 副标题 | 0 | `--letter-spacing-subheading` |
| 正文 | 0.01em | `--letter-spacing-body` |
| 说明文字 | 0.02em | `--letter-spacing-caption` |
| 顶部标注 | 0.1em | `--letter-spacing-overline` |

### 4.3 中文优化

```css
/* 中文标题 */
.chinese-heading {
  letter-spacing: var(--letter-spacing-chinese-heading); /* 0.02em */
}

/* 中文正文 */
.chinese-body {
  letter-spacing: var(--letter-spacing-chinese-body); /* 0.05em */
}
```

---

## 5. 字体加载优化

### 5.1 预加载策略

在 HTML `<head>` 中添加预加载：

```html
<link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/fonts/plus-jakarta-var.woff2" as="font" type="font/woff2" crossorigin />
```

### 5.2 字体显示策略

```css
@font-face {
  font-family: 'Inter';
  font-display: swap; /* 立即显示后备字体，字体加载后替换 */
}
```

### 5.3 字体加载状态

系统自动在 `<html>` 元素上添加状态类：

| 状态类 | 说明 |
|--------|------|
| `fonts-loading` | 字体正在加载 |
| `fonts-loaded` | 字体加载完成 |
| `fonts-failed` | 字体加载失败 |

### 5.4 防止 FOUT/FOIT

```css
.fonts-loading * {
  font-display: swap;
}

.fonts-failed * {
  font-family: system-ui, -apple-system, sans-serif !important;
}
```

---

## 6. CSS 变量参考

### 6.1 字体家族

```css
--font-family-display    /* 展示字体 */
--font-family-primary    /* 主字体 */
--font-family-secondary  /* 次要字体 */
--font-family-mono       /* 等宽字体 */
--font-family-chinese    /* 中文字体 */
```

### 6.2 字重

```css
--font-weight-thin: 100
--font-weight-extralight: 200
--font-weight-light: 300
--font-weight-regular: 400
--font-weight-medium: 500
--font-weight-semibold: 600
--font-weight-bold: 700
--font-weight-extrabold: 800
--font-weight-black: 900
```

### 6.3 字体大小

```css
/* 固定大小 */
--font-size-xs: 0.75rem
--font-size-sm: 0.875rem
--font-size-base: 1rem
--font-size-lg: 1.125rem
--font-size-xl: 1.25rem
--font-size-2xl: 1.5rem
--font-size-3xl: 1.875rem
--font-size-4xl: 2.25rem
--font-size-5xl: 3rem
--font-size-6xl: 3.75rem

/* 响应式大小 */
--font-size-display-2xl-responsive
--font-size-display-xl-responsive
--font-size-display-lg-responsive
--font-size-h1-responsive
--font-size-h2-responsive
--font-size-h3-responsive
--font-size-body-responsive
```

### 6.4 行高

```css
--line-height-none: 1
--line-height-tight: 1.15
--line-height-snug: 1.25
--line-height-normal: 1.375
--line-height-relaxed: 1.5
--line-height-loose: 1.625
--line-height-extra-loose: 1.75
```

### 6.5 字间距

```css
--letter-spacing-tighter: -0.05em
--letter-spacing-tight: -0.025em
--letter-spacing-normal: 0
--letter-spacing-wide: 0.025em
--letter-spacing-wider: 0.05em
--letter-spacing-widest: 0.1em
```

---

## 7. 工具类参考

### 7.1 字体家族

```css
.font-display    /* 展示字体 */
.font-primary    /* 主字体 */
.font-secondary  /* 次要字体 */
.font-mono       /* 等宽字体 */
.font-chinese    /* 中文字体 */
```

### 7.2 字重

```css
.font-thin       /* 100 */
.font-light      /* 300 */
.font-regular    /* 400 */
.font-medium     /* 500 */
.font-semibold   /* 600 */
.font-bold       /* 700 */
.font-extrabold  /* 800 */
```

### 7.3 字体大小

```css
.text-xs      /* 0.75rem */
.text-sm      /* 0.875rem */
.text-base    /* 1rem */
.text-lg      /* 1.125rem */
.text-xl      /* 1.25rem */
.text-2xl     /* 1.5rem */
.text-3xl     /* 1.875rem */
.text-4xl     /* 2.25rem */
.text-5xl     /* 3rem */
```

### 7.4 响应式字体大小

```css
.text-display-2xl  /* 响应式超大展示 */
.text-display-xl   /* 响应式大展示 */
.text-display-lg   /* 响应式中展示 */
.text-h1           /* 响应式一级标题 */
.text-h2           /* 响应式二级标题 */
.text-h3           /* 响应式三级标题 */
.text-body         /* 响应式正文 */
```

### 7.5 行高

```css
.leading-none      /* 1 */
.leading-tight     /* 1.15 */
.leading-snug      /* 1.25 */
.leading-normal    /* 1.375 */
.leading-relaxed   /* 1.5 */
.leading-loose     /* 1.625 */
```

### 7.6 字间距

```css
.tracking-tighter  /* -0.05em */
.tracking-tight    /* -0.025em */
.tracking-normal   /* 0 */
.tracking-wide     /* 0.025em */
.tracking-wider    /* 0.05em */
.tracking-widest   /* 0.1em */
```

### 7.7 文本处理

```css
.truncate          /* 单行省略 */
.line-clamp-1      /* 单行截断 */
.line-clamp-2      /* 两行截断 */
.line-clamp-3      /* 三行截断 */
.text-balance      /* 平衡换行 */
.text-pretty       /* 优化换行 */
```

---

## 8. 最佳实践

### 8.1 标题使用

```html
<!-- 推荐：使用语义化标签 + 样式类 -->
<h1 class="t-display-xl">页面主标题</h1>
<h2 class="t-h2">章节标题</h2>

<!-- 不推荐：仅使用样式类 -->
<div class="t-h1">这不是真正的标题</div>
```

### 8.2 正文使用

```html
<!-- 推荐：使用响应式正文 -->
<p class="t-body">
  这是一段正文内容，会根据屏幕大小自动调整字号。
</p>

<!-- 推荐：大号正文用于重要内容 -->
<p class="t-body-lg">
  这是一段重要内容，字号稍大，更加醒目。
</p>
```

### 8.3 中文排版

```html
<!-- 中文段落缩进 -->
<div class="chinese-indent">
  <p>第一段内容...</p>
  <p>第二段内容（自动缩进）...</p>
</div>

<!-- 中英文混排 -->
<p class="chinese-mixed">
  这是一段包含 English words 的中文内容。
</p>
```

### 8.4 响应式设计

```css
/* 推荐：使用响应式变量 */
.responsive-title {
  font-size: var(--font-size-h1-responsive);
  line-height: var(--line-height-heading);
}

/* 不推荐：硬编码断点 */
.bad-title {
  font-size: 2.5rem;
}
@media (max-width: 768px) {
  .bad-title {
    font-size: 1.75rem;
  }
}
```

---

## 9. 性能优化建议

### 9.1 字体文件优化

1. 使用可变字体（Variable Fonts）减少文件数量
2. 仅加载需要的字重
3. 使用 WOFF2 格式
4. 启用 CDN 加速

### 9.2 加载优化

1. 使用 `preload` 预加载关键字体
2. 使用 `font-display: swap` 防止 FOIT
3. 利用 `sessionStorage` 缓存加载状态
4. 考虑使用 `optional` 策略在慢速网络

### 9.3 渲染优化

```css
/* 启用字体特性 */
html {
  font-feature-settings: 'kern' 1, 'liga' 1, 'calt' 1;
  font-kerning: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 禁用字体合成 */
* {
  font-synthesis: none;
}
```

---

## 10. 无障碍支持

### 10.1 减少动画

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 10.2 高对比度模式

```css
@media (prefers-contrast: high) {
  body {
    font-weight: 500; /* 增加字重提高可读性 */
  }
}
```

### 10.3 文本可读性

- 正文最小字号：14px（移动端）
- 行高最小值：1.5
- 段落间距：至少 1em
- 对比度：至少 4.5:1

---

## 11. 文件结构

```
src/
├── styles/
│   └── typography-system.css    # 字体系统主文件
├── scripts/
│   └── font-loader.ts           # 字体加载脚本
├── layouts/
│   └── Layout.astro             # 布局文件（已集成字体系统）
└── public/
    └── fonts/                   # 字体文件目录
        ├── inter-var.woff2
        ├── inter-var-italic.woff2
        ├── plus-jakarta-var.woff2
        ├── plus-jakarta-var-italic.woff2
        └── jetbrains-mono-var.woff2
```

---

## 12. 版本历史

| 版本 | 日期 | 更新内容 |
|------|------|----------|
| 1.0.0 | 2024 | 初始版本，完整字体系统 |

---

如有问题或建议，请联系开发团队。
