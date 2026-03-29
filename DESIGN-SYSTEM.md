# Premium Design System v3.0.0
# 高密度PCB板网站设计规范文档

## 目录

1. [设计理念](#设计理念)
2. [色彩系统](#色彩系统)
3. [字体系统](#字体系统)
4. [间距系统](#间距系统)
5. [卡片组件](#卡片组件)
6. [按钮组件](#按钮组件)
7. [表单组件](#表单组件)
8. [导航组件](#导航组件)
9. [布局系统](#布局系统)
10. [动画系统](#动画系统)
11. [响应式设计](#响应式设计)
12. [可访问性](#可访问性)

---

## 设计理念

### 核心原则

1. **极简主义与功能性并重** - 每个设计元素都有明确的目的
2. **精致的微交互** - 细节决定品质
3. **卓越的可访问性** - 确保所有用户都能良好使用
4. **响应式优先** - 从移动端到桌面端的无缝体验
5. **性能优化** - 快速加载，流畅交互

### 视觉风格

- **暗色主题为主** - 科技感、专业感
- **青色为主色调** - #00E5FF 作为品牌色
- **玻璃态效果** - 模糊、透明、渐变
- **微妙的发光效果** - 增强视觉层次

---

## 色彩系统

### 主色调

| 名称 | 色值 | 用途 |
|------|------|------|
| Primary Bright | `#00E5FF` | 主要强调色、链接、图标 |
| Primary Vivid | `#22d3ee` | 渐变中间色 |
| Primary Deep | `#0891b2` | 渐变结束色 |

### 背景色

| 名称 | 色值 | 用途 |
|------|------|------|
| BG Primary | `#030712` | 主背景 |
| BG Secondary | `#0a0f1a` | 次级背景 |
| BG Elevated | `#1a2234` | 提升层背景 |

### 文字色

| 名称 | 色值 | 对比度 | 用途 |
|------|------|--------|------|
| Text Primary | `#ffffff` | 21:1 | 主要文字 |
| Text Secondary | `rgba(255, 255, 255, 0.88)` | 18.5:1 | 次要文字 |
| Text Tertiary | `rgba(255, 255, 255, 0.75)` | 15.7:1 | 三级文字 |
| Text Muted | `rgba(255, 255, 255, 0.60)` | 12.6:1 | 弱化文字 |

### 渐变

```css
/* 主要渐变 */
--gradient-hero-premium: linear-gradient(135deg, 
  #00E5FF 0%, #06b6d4 25%, #22d3ee 50%, #0891b2 75%, #0e7490 100%);

/* 卡片渐变 */
--gradient-card-premium: linear-gradient(165deg, 
  rgba(6, 182, 212, 0.1) 0%, rgba(10, 15, 26, 0.05) 40%, rgba(3, 7, 18, 0.03) 100%);

/* 玻璃渐变 */
--gradient-glass: linear-gradient(135deg, 
  rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(255, 255, 255, 0.05) 100%);
```

### 阴影

```css
/* 卡片阴影 */
--shadow-card-premium: 
  0 0 0 1px rgba(6, 182, 212, 0.08),
  0 2px 4px rgba(0, 0, 0, 0.2),
  0 8px 16px rgba(0, 0, 0, 0.15),
  0 16px 32px rgba(0, 0, 0, 0.1);

/* 悬停阴影 */
--shadow-card-premium-hover: 
  0 0 0 1px rgba(0, 229, 255, 0.2),
  0 4px 8px rgba(0, 0, 0, 0.25),
  0 16px 32px rgba(0, 0, 0, 0.2),
  0 32px 64px rgba(0, 0, 0, 0.15),
  0 0 60px rgba(0, 229, 255, 0.15);

/* 发光效果 */
--shadow-glow-bright: 0 0 30px rgba(0, 229, 255, 0.4);
```

---

## 字体系统

### 字体族

```css
--font-family-display: 'Plus Jakarta Sans', 'Inter', sans-serif;
--font-family-primary: 'Inter', sans-serif;
--font-family-mono: 'JetBrains Mono', monospace;
```

### 字号比例

| 名称 | 尺寸 | 行高 | 用途 |
|------|------|------|------|
| Display 2XL | 4.5rem (72px) | 1.1 | 超大标题 |
| Display XL | 3.5rem (56px) | 1.15 | 大标题 |
| Display LG | 2.5rem (40px) | 1.2 | 中标题 |
| H1 | 2.25rem (36px) | 1.25 | 一级标题 |
| H2 | 1.875rem (30px) | 1.3 | 二级标题 |
| H3 | 1.5rem (24px) | 1.35 | 三级标题 |
| H4 | 1.25rem (20px) | 1.4 | 四级标题 |
| Body LG | 1.125rem (18px) | 1.65 | 大正文 |
| Body | 1rem (16px) | 1.6 | 正文 |
| Body SM | 0.875rem (14px) | 1.5 | 小正文 |
| Caption | 0.75rem (12px) | 1.4 | 说明文字 |

### 字重

| 名称 | 值 | 用途 |
|------|------|------|
| Thin | 100 | 装饰性文字 |
| Light | 300 | 辅助文字 |
| Regular | 400 | 正文 |
| Medium | 500 | 强调文字 |
| Semibold | 600 | 小标题 |
| Bold | 700 | 标题 |
| Extrabold | 800 | 大标题 |

---

## 间距系统

### 基础间距

| 名称 | 值 | 像素值 |
|------|------|--------|
| space-1 | 0.25rem | 4px |
| space-2 | 0.5rem | 8px |
| space-3 | 0.75rem | 12px |
| space-4 | 1rem | 16px |
| space-5 | 1.25rem | 20px |
| space-6 | 1.5rem | 24px |
| space-8 | 2rem | 32px |
| space-10 | 2.5rem | 40px |
| space-12 | 3rem | 48px |
| space-16 | 4rem | 64px |
| space-20 | 5rem | 80px |
| space-24 | 6rem | 96px |

### 区块间距

```css
--section-spacing-sm: 4rem;   /* 64px */
--section-spacing-md: 6rem;   /* 96px */
--section-spacing-lg: 8rem;   /* 128px */
--section-spacing-xl: 10rem;  /* 160px */
```

### 网格间距

```css
--grid-gap-sm: 1rem;    /* 16px */
--grid-gap-md: 1.5rem;  /* 24px */
--grid-gap-lg: 2rem;    /* 32px */
--grid-gap-xl: 2.5rem;  /* 40px */
```

---

## 卡片组件

### 基础卡片

```html
<div class="card-v3">
  <div class="card-v3-icon">
    <svg><!-- icon --></svg>
  </div>
  <h3 class="card-v3-title">标题</h3>
  <p class="card-v3-desc">描述文字</p>
  <a href="#" class="card-v3-link">
    了解更多
    <svg><!-- arrow --></svg>
  </a>
</div>
```

### 卡片变体

| 类名 | 描述 |
|------|------|
| `.card-v3` | 基础卡片 |
| `.card-v3-glass` | 玻璃态卡片 |
| `.card-v3-featured` | 特色卡片 |
| `.card-v3-flat` | 扁平卡片 |
| `.card-v3-bordered` | 边框卡片 |

### 卡片尺寸

| 类名 | 内边距 | 圆角 |
|------|--------|------|
| `.card-v3-sm` | 1.25rem | 1rem |
| `.card-v3` (默认) | 2rem | 1.5rem |
| `.card-v3-lg` | 2.5rem | 2rem |

### 卡片交互

```css
/* 悬停效果 */
.card-v3:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-premium-hover);
}

/* 点击效果 */
.card-v3:active {
  transform: translateY(-2px) scale(0.99);
}
```

---

## 按钮组件

### 基础按钮

```html
<button class="btn-v3 btn-v3-primary">
  按钮文字
  <svg><!-- icon --></svg>
</button>
```

### 按钮变体

| 类名 | 描述 |
|------|------|
| `.btn-v3-primary` | 主要按钮 |
| `.btn-v3-secondary` | 次要按钮 |
| `.btn-v3-ghost` | 幽灵按钮 |
| `.btn-v3-outline` | 轮廓按钮 |
| `.btn-v3-gradient` | 渐变按钮 |

### 按钮尺寸

| 类名 | 高度 | 内边距 |
|------|------|--------|
| `.btn-v3-sm` | 36px | 0.625rem 1rem |
| `.btn-v3` (默认) | 44px | 0.75rem 1.5rem |
| `.btn-v3-lg` | 52px | 1rem 2rem |
| `.btn-v3-xl` | 60px | 1.125rem 2.5rem |

### 按钮状态

```css
/* 悬停 */
.btn-v3:hover {
  box-shadow: var(--shadow-button-premium-hover);
}

/* 点击 */
.btn-v3:active {
  transform: scale(0.98);
}

/* 禁用 */
.btn-v3:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 加载中 */
.btn-v3-loading {
  pointer-events: none;
}
```

---

## 表单组件

### 输入框

```html
<input type="text" class="input-v3" placeholder="请输入...">
```

### 输入框尺寸

| 类名 | 高度 |
|------|------|
| `.input-v3-sm` | 36px |
| `.input-v3` (默认) | 44px |
| `.input-v3-lg` | 52px |

### 文本域

```html
<textarea class="textarea-v3" placeholder="请输入..."></textarea>
```

### 选择框

```html
<select class="select-v3">
  <option>选项一</option>
  <option>选项二</option>
</select>
```

### 复选框

```html
<label class="checkbox-v3">
  <input type="checkbox">
  <span class="checkbox-v3-box">
    <svg><!-- check icon --></svg>
  </span>
  <span class="checkbox-v3-label">选项文字</span>
</label>
```

### 单选框

```html
<label class="radio-v3">
  <input type="radio" name="group">
  <span class="radio-v3-circle"></span>
  <span class="radio-v3-label">选项文字</span>
</label>
```

---

## 导航组件

### 导航栏

```html
<nav class="navbar-v3">
  <div class="navbar-v3-inner">
    <a href="/" class="navbar-v3-logo">
      <div class="navbar-v3-logo-icon">
        <svg><!-- logo --></svg>
      </div>
      <span class="navbar-v3-logo-text">品牌名</span>
    </a>
    
    <div class="navbar-v3-menu">
      <a href="#" class="navbar-v3-link active">首页</a>
      <a href="#" class="navbar-v3-link">产品</a>
      <a href="#" class="navbar-v3-link">关于</a>
    </div>
    
    <div class="navbar-v3-actions">
      <button class="btn-v3 btn-v3-primary">联系我们</button>
    </div>
  </div>
</nav>
```

### 导航栏特性

- 固定定位 (position: fixed)
- 滚动时背景变化
- 移动端汉堡菜单
- 平滑过渡动画

---

## 布局系统

### 容器

```css
.container-v3 {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 clamp(1rem, 3vw, 2rem);
}
```

### 网格

```css
/* 基础网格 */
.grid-v3-2 { grid-template-columns: repeat(2, 1fr); }
.grid-v3-3 { grid-template-columns: repeat(3, 1fr); }
.grid-v3-4 { grid-template-columns: repeat(4, 1fr); }

/* 自适应网格 */
.grid-v3-auto {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
}
```

### Flexbox 工具类

```css
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.gap-4 { gap: 1rem; }
```

---

## 动画系统

### 入场动画

| 类名 | 效果 |
|------|------|
| `.animate-v3-fade-in` | 淡入 |
| `.animate-v3-fade-in-up` | 从下淡入 |
| `.animate-v3-fade-in-down` | 从上淡入 |
| `.animate-v3-scale-in` | 缩放淡入 |

### 持续动画

| 类名 | 效果 |
|------|------|
| `.animate-v3-float` | 浮动 |
| `.animate-v3-pulse` | 脉冲 |
| `.animate-v3-spin` | 旋转 |
| `.animate-v3-glow` | 发光 |

### 悬停效果

| 类名 | 效果 |
|------|------|
| `.hover-v3-lift` | 上浮 |
| `.hover-v3-scale` | 缩放 |
| `.hover-v3-glow` | 发光 |
| `.hover-v3-shine` | 闪光 |

### 缓动函数

```css
--ease-premium: cubic-bezier(0.16, 1, 0.3, 1);
--ease-smooth-out: cubic-bezier(0.33, 1, 0.68, 1);
--ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### 动画时长

```css
--duration-instant: 100ms;
--duration-fast: 150ms;
--duration-normal: 250ms;
--duration-slow: 400ms;
--duration-slower: 600ms;
```

---

## 响应式设计

### 断点

| 断点 | 宽度 | 设备 |
|------|------|------|
| xs | < 480px | 小手机 |
| sm | < 640px | 手机 |
| md | < 768px | 平板竖屏 |
| lg | < 1024px | 平板横屏 |
| xl | < 1280px | 小桌面 |
| 2xl | < 1536px | 大桌面 |

### 响应式工具类

```css
/* 显示/隐藏 */
.md:hidden { display: none; }  /* 平板以下隐藏 */
.lg:block { display: block; }  /* 桌面显示 */

/* 响应式网格 */
@media (max-width: 1024px) {
  .lg\:grid-v3-3 { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .md\:grid-v3-2 { grid-template-columns: 1fr; }
}
```

### 移动端优化

- 触摸友好的点击区域 (最小 44px)
- 简化的导航
- 优化的字体大小
- 减少的动画复杂度

---

## 可访问性

### 焦点状态

```css
.focus-ring:focus-visible {
  outline: none;
  box-shadow: 
    0 0 0 2px var(--color-bg-primary),
    0 0 0 4px var(--color-primary-bright);
}
```

### 减少动画

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 颜色对比度

- 所有文字对比度 ≥ 4.5:1
- 大文字对比度 ≥ 3:1
- 交互元素对比度 ≥ 3:1

### 语义化 HTML

- 使用正确的标题层级 (h1-h6)
- 使用语义化标签 (nav, main, article, section)
- 为图标添加 aria-label
- 为表单添加 label

---

## 文件结构

```
src/styles/
├── variables.css           # 基础变量
├── global.css              # 全局样式
├── components.css          # 基础组件
├── animations.css          # 基础动画
├── typography-system.css   # 排版系统
│
├── design-system-premium.css  # 高级设计系统
├── cards-premium.css          # 高级卡片组件
├── layout-premium.css         # 高级布局系统
├── components-premium.css     # 高级UI组件
├── homepage-premium.css       # 首页样式
└── animations-premium.css     # 高级动画
```

---

## 使用指南

### 快速开始

1. 在项目中导入样式文件
2. 使用提供的 CSS 类名
3. 根据需要自定义 CSS 变量

### 最佳实践

1. **优先使用语义化类名** - 如 `.card-v3-title` 而非 `.text-lg`
2. **组合使用工具类** - 如 `.flex.items-center.gap-4`
3. **遵循间距比例** - 使用预定义的间距变量
4. **保持一致性** - 同类元素使用相同样式

### 性能优化

1. 避免过度使用 `box-shadow`
2. 使用 `will-change` 优化动画
3. 合理使用 `transform` 和 `opacity`
4. 启用 GPU 加速

---

## 版本历史

### v3.0.0 (当前版本)
- 全新的设计系统架构
- 增强的色彩对比度
- 优化的响应式设计
- 完善的动画系统
- 改进的可访问性

---

*本文档由 Premium Design System v3.0.0 生成*
