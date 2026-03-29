# 高密度PCB网站设计规范文档

## 目录

1. [设计原则](#设计原则)
2. [色彩系统](#色彩系统)
3. [字体系统](#字体系统)
4. [间距系统](#间距系统)
5. [阴影系统](#阴影系统)
6. [圆角系统](#圆角系统)
7. [动画系统](#动画系统)
8. [组件规范](#组件规范)
9. [布局规范](#布局规范)
10. [响应式设计](#响应式设计)

---

## 设计原则

### 核心理念

1. **一致性** - 所有页面和组件遵循统一的设计语言
2. **层次感** - 通过颜色、大小、间距建立清晰的视觉层次
3. **可访问性** - 确保所有用户都能轻松使用
4. **性能优先** - 优化动画和交互，确保流畅体验
5. **品牌识别** - 突出科技感和专业性的品牌形象

### 设计风格

- **科技感**：采用深色背景配合青色(Cyan)主色调
- **专业性**：清晰的排版和精确的间距
- **现代感**：渐变效果、微妙动画、玻璃态设计
- **高端感**：精致的阴影和发光效果

---

## 色彩系统

### 主色调

```css
--color-primary-50: #ecfeff;
--color-primary-100: #cffafe;
--color-primary-200: #a5f3fc;
--color-primary-300: #67e8f9;
--color-primary-400: #22d3ee;
--color-primary-500: #06b6d4;  /* 主色 */
--color-primary-600: #0891b2;
--color-primary-700: #0e7490;
--color-primary-800: #155e75;
--color-primary-900: #164e63;
```

### 强调色

```css
--color-accent-400: #00E5FF;
--color-accent-500: #00D4FF;
```

### 背景色

```css
--color-bg-primary: #030712;    /* 主背景 */
--color-bg-secondary: #0a0f1a;  /* 次背景 */
--color-bg-tertiary: #111827;   /* 第三背景 */
```

### 文字色

```css
--color-text-primary: #f8fafc;
--color-text-secondary: #cbd5e1;
--color-text-tertiary: #94a3b8;
--color-text-muted: #64748b;
```

### 渐变色

```css
/* 主渐变 */
--gradient-primary: linear-gradient(135deg, #06b6d4 0%, #00E5FF 100%);

/* 英雄区渐变 */
--gradient-hero: linear-gradient(135deg, #06b6d4 0%, #22d3ee 50%, #00E5FF 100%);

/* 按钮渐变 */
--gradient-button: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);

/* 卡片渐变 */
--gradient-card: linear-gradient(165deg, 
  rgba(6, 182, 212, 0.06) 0%, 
  rgba(10, 15, 26, 0.03) 50%, 
  rgba(3, 7, 18, 0.02) 100%);
```

### 使用规范

| 用途 | 颜色 | 说明 |
|------|------|------|
| 主要按钮 | primary-500 → primary-600 | 渐变背景 |
| 链接/高亮 | primary-400 | 悬停时变为 accent-400 |
| 图标 | primary-400 | 悬停时发光效果 |
| 标签背景 | primary-500 (8% opacity) | 配合 primary-400 边框 |
| 成功状态 | emerald-400 | 绿色系 |
| 警告状态 | amber-400 | 黄色系 |
| 错误状态 | red-400 | 红色系 |

---

## 字体系统

### 字体家族

```css
/* 展示字体 */
--font-family-display: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif;

/* 正文字体 */
--font-family-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif;

/* 等宽字体 */
--font-family-mono: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
```

### 字号系统

```css
--font-size-caption: 0.75rem;     /* 12px */
--font-size-small: 0.875rem;      /* 14px */
--font-size-base: 1rem;           /* 16px */
--font-size-h4: 1.125rem;         /* 18px */
--font-size-h3: 1.25rem;          /* 20px */
--font-size-h2: 1.5rem;           /* 24px */
--font-size-h1: 2rem;             /* 32px */
--font-size-display: 2.5rem;      /* 40px */
--font-size-display-lg: 3.5rem;   /* 56px */
```

### 字重

```css
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
```

### 行高

```css
--line-height-tight: 1.25;
--line-height-normal: 1.5;
--line-height-relaxed: 1.625;
--line-height-loose: 2;
```

### 使用规范

| 元素 | 字号 | 字重 | 行高 |
|------|------|------|------|
| 页面标题 | display-lg | 500 | 1.1 |
| 区块标题 | h2 | 500 | 1.3 |
| 卡片标题 | h4 | 600 | 1.3 |
| 正文 | base | 400 | 1.7 |
| 辅助文字 | small | 400 | 1.6 |
| 标签/徽章 | caption | 500 | 1.4 |

---

## 间距系统

### 基础间距

```css
--spacing-0: 0;
--spacing-1: 0.25rem;   /* 4px */
--spacing-2: 0.5rem;    /* 8px */
--spacing-3: 0.75rem;   /* 12px */
--spacing-4: 1rem;      /* 16px */
--spacing-5: 1.25rem;   /* 20px */
--spacing-6: 1.5rem;    /* 24px */
--spacing-8: 2rem;      /* 32px */
--spacing-10: 2.5rem;   /* 40px */
--spacing-12: 3rem;     /* 48px */
--spacing-16: 4rem;     /* 64px */
--spacing-20: 5rem;     /* 80px */
--spacing-24: 6rem;     /* 96px */
```

### 区块间距

```css
--section-padding-y: 5rem;  /* 80px 上下 */
--container-padding: 1.5rem; /* 24px 左右 */
```

### 使用规范

| 场景 | 间距 |
|------|------|
| 卡片内边距 | 2rem (32px) |
| 区块间距 | 5rem (80px) |
| 元素间距 | 1.5rem (24px) |
| 文字间距 | 0.5rem (8px) |
| 图标与文字 | 0.5rem (8px) |

---

## 阴影系统

### 卡片阴影

```css
--shadow-card: 
  0 0 0 1px rgba(255, 255, 255, 0.05),
  0 4px 8px rgba(0, 0, 0, 0.25),
  0 12px 24px rgba(0, 0, 0, 0.2),
  0 24px 48px rgba(0, 0, 0, 0.15);

--shadow-card-hover: 
  0 0 0 1px rgba(6, 182, 212, 0.2),
  0 8px 16px rgba(0, 0, 0, 0.3),
  0 20px 40px rgba(0, 0, 0, 0.25),
  0 0 40px rgba(6, 182, 212, 0.15);
```

### 按钮阴影

```css
--shadow-button: 
  0 4px 12px rgba(6, 182, 212, 0.3),
  0 0 20px rgba(6, 182, 212, 0.2);

--shadow-button-hover: 
  0 8px 20px rgba(6, 182, 212, 0.4),
  0 0 30px rgba(6, 182, 212, 0.3);
```

### 发光效果

```css
--shadow-glow-xs: 0 0 10px rgba(6, 182, 212, 0.3);
--shadow-glow-sm: 0 0 20px rgba(6, 182, 212, 0.4);
--shadow-glow-md: 0 0 30px rgba(6, 182, 212, 0.5);
```

---

## 圆角系统

```css
--radius-sm: 0.25rem;    /* 4px */
--radius-md: 0.375rem;   /* 6px */
--radius-lg: 0.5rem;     /* 8px */
--radius-xl: 0.75rem;    /* 12px */
--radius-2xl: 1rem;      /* 16px */
--radius-3xl: 1.5rem;    /* 24px */
--radius-full: 9999px;   /* 完全圆角 */
```

### 使用规范

| 元素 | 圆角 |
|------|------|
| 卡片 | 2xl (16px) |
| 按钮 | xl (12px) |
| 标签 | full (完全圆角) |
| 输入框 | xl (12px) |
| 图标容器 | xl (12px) |
| 弹窗 | 3xl (24px) |

---

## 动画系统

### 过渡时长

```css
--transition-fast: 150ms;
--transition-normal: 300ms;
--transition-slow: 500ms;
```

### 缓动函数

```css
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
```

### 动画效果

```css
/* 淡入上移 */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* 脉冲 */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

/* 渐变移动 */
@keyframes gradientShift {
  0%, 100% { background-position: 0% center; }
  50% { background-position: 100% center; }
}
```

---

## 组件规范

### 卡片组件

#### 基础卡片

```html
<div class="card">
  <div class="card-glow"></div>
  <div class="card-content">
    <div class="card-icon">
      <svg><!-- icon --></svg>
    </div>
    <h3 class="card-title">标题</h3>
    <p class="card-desc">描述文字</p>
  </div>
</div>
```

#### 卡片状态

| 状态 | 背景 | 边框 | 变换 |
|------|------|------|------|
| 默认 | gradient-card | primary-500 (10%) | none |
| 悬停 | gradient-card-hover | primary-500 (25%) | translateY(-6px) |

#### 卡片变体

- `.card-sm` - 小型卡片
- `.card-lg` - 大型卡片
- `.card-featured` - 特色卡片
- `.card-horizontal` - 水平布局卡片

### 按钮组件

#### 主要按钮

```html
<a class="btn btn-primary">
  <span>按钮文字</span>
  <svg><!-- icon --></svg>
</a>
```

#### 按钮变体

| 变体 | 类名 | 用途 |
|------|------|------|
| 主要 | .btn-primary | 主要操作 |
| 次要 | .btn-secondary | 次要操作 |
| 轮廓 | .btn-outline | 辅助操作 |

### 标签组件

```html
<span class="card-tag">标签文字</span>
```

#### 标签变体

- `.card-tag-success` - 成功状态
- `.card-tag-warning` - 警告状态
- `.card-tag-info` - 信息状态

---

## 布局规范

### 容器

```css
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--container-padding);
}
```

### 网格系统

```css
/* 两列网格 */
.card-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

/* 三列网格 */
.card-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

/* 四列网格 */
.card-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}
```

### 页面结构

```
┌─────────────────────────────────────┐
│             导航栏                   │
├─────────────────────────────────────┤
│                                     │
│            英雄区                    │
│         (Hero Section)              │
│                                     │
├─────────────────────────────────────┤
│                                     │
│           内容区块 1                 │
│                                     │
├─────────────────────────────────────┤
│                                     │
│           内容区块 2                 │
│                                     │
├─────────────────────────────────────┤
│                                     │
│            页脚                      │
│                                     │
└─────────────────────────────────────┘
```

---

## 响应式设计

### 断点系统

```css
/* 大屏幕 */
@media (min-width: 1280px) { }

/* 中等屏幕 */
@media (max-width: 1200px) { }

/* 平板 */
@media (max-width: 768px) { }

/* 手机 */
@media (max-width: 480px) { }
```

### 响应式规范

| 断点 | 网格列数 | 容器宽度 | 卡片间距 |
|------|----------|----------|----------|
| > 1200px | 4列 | 1280px | 24px |
| 768-1200px | 2-3列 | 100% | 24px |
| 480-768px | 1-2列 | 100% | 24px |
| < 480px | 1列 | 100% | 16px |

### 移动端适配

1. **导航栏**：折叠为汉堡菜单
2. **卡片网格**：单列显示
3. **字体大小**：适当缩小
4. **间距**：减少内外边距
5. **触摸目标**：最小44px × 44px

---

## 文件结构

```
src/styles/
├── design-system.css    # 设计系统核心变量
├── global.css           # 全局样式
├── cards-unified.css    # 统一卡片组件
├── home-optimized.css   # 首页样式
├── products-optimized-v2.css  # 产品页样式
├── solutions-optimized-v2.css # 解决方案页样式
├── pages-optimized.css  # 公共页面样式
├── navbar-enhanced.css  # 导航栏样式
├── footer-enhanced.css  # 页脚样式
└── layout-optimized.css # 布局样式
```

---

## 最佳实践

### CSS 编写规范

1. 使用 CSS 变量而非硬编码值
2. 遵循 BEM 命名约定
3. 保持选择器简洁
4. 使用逻辑属性（如 `inset` 代替 `top/right/bottom/left`）
5. 添加 `prefers-reduced-motion` 媒体查询

### 性能优化

1. 使用 `will-change` 优化动画性能
2. 避免过度使用 `box-shadow`
3. 使用 CSS 变换代替位置属性
4. 合理使用 `contain` 属性

### 可访问性

1. 确保颜色对比度 ≥ 4.5:1
2. 提供焦点状态样式
3. 使用语义化 HTML
4. 添加适当的 ARIA 标签

---

*文档版本：1.0*
*最后更新：2024年*
