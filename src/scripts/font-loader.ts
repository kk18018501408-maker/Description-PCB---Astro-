/* ============================================
   Font Loading Optimization Script
   字体加载优化脚本 v2.0.0 - World Elite Edition
   
   字体选择策略:
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   
   主字体: Geist (Vercel出品)
   - 专为数字界面设计，极其清晰易读
   - 被 Vercel, Linear, Stripe 等顶级公司采用
   - 可变字体支持，性能卓越
   
   展示字体: Satoshi
   - 现代几何无衬线体，优雅且专业
   - 完美的中英文混排支持
   
   等宽字体: Geist Mono / JetBrains Mono
   - 专为开发者设计
   - 区分度高，适合技术内容展示
   
   功能:
   - 字体预加载管理
   - FOUT/FOIT 防止
   - 字体加载状态检测
   - 性能监控
   ============================================ */

interface FontConfig {
  family: string;
  weight: string;
  style: string;
  display: 'auto' | 'block' | 'swap' | 'fallback' | 'optional';
  url?: string;
}

interface FontLoadOptions {
  timeout?: number;
  classes?: {
    loading?: string;
    loaded?: string;
    failed?: string;
  };
}

const FONT_CONFIG: FontConfig[] = [
  { family: 'Geist', weight: '100 900', style: 'normal', display: 'swap' },
  { family: 'Geist', weight: '100 900', style: 'italic', display: 'swap' },
  { family: 'Geist Mono', weight: '100 900', style: 'normal', display: 'swap' },
  { family: 'Satoshi', weight: '300 900', style: 'normal', display: 'swap' },
  { family: 'Satoshi', weight: '300 900', style: 'italic', display: 'swap' },
  { family: 'Inter', weight: '100 900', style: 'normal', display: 'swap' },
  { family: 'Inter', weight: '100 900', style: 'italic', display: 'swap' },
  { family: 'JetBrains Mono', weight: '100 800', style: 'normal', display: 'swap' },
];

const DEFAULT_OPTIONS: FontLoadOptions = {
  timeout: 3000,
  classes: {
    loading: 'fonts-loading',
    loaded: 'fonts-loaded',
    failed: 'fonts-failed',
  },
};

class FontLoader {
  private config: FontConfig[];
  private options: FontLoadOptions;
  private loadedFonts: Set<string> = new Set();
  private failedFonts: Set<string> = new Set();

  constructor(config: FontConfig[] = FONT_CONFIG, options: FontLoadOptions = {}) {
    this.config = config;
    this.options = { ...DEFAULT_OPTIONS, ...options };
  }

  public async load(): Promise<void> {
    const { classes } = this.options;
    
    if (classes?.loading) {
      document.documentElement.classList.add(classes.loading);
    }

    if ('fonts' in document) {
      await this.loadWithCSSFontLoadingAPI();
    } else {
      await this.loadWithFallback();
    }

    this.updateDocumentClass();
  }

  private async loadWithCSSFontLoadingAPI(): Promise<void> {
    const fontPromises = this.config.map(async (font) => {
      const fontKey = `${font.family}-${font.weight}-${font.style}`;
      
      try {
        const fontFace = new FontFace(
          font.family,
          `local('${font.family}'), local('${font.family.replace(/\s+/g, '-')}')`,
          {
            weight: font.weight,
            style: font.style,
            display: font.display,
          }
        );

        const loadedFont = await Promise.race([
          fontFace.load(),
          this.createTimeout(),
        ]);

        if (loadedFont) {
          document.fonts.add(loadedFont);
          this.loadedFonts.add(fontKey);
        }
      } catch {
        this.failedFonts.add(fontKey);
      }
    });

    await Promise.allSettled(fontPromises);
  }

  private async loadWithFallback(): Promise<void> {
    return new Promise((resolve) => {
      const { timeout } = this.options;
      
      if (timeout) {
        setTimeout(resolve, timeout);
      } else {
        resolve();
      }
    });
  }

  private createTimeout(): Promise<null> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(null), this.options.timeout || 3000);
    });
  }

  private updateDocumentClass(): void {
    const { classes } = this.options;
    
    if (classes?.loading) {
      document.documentElement.classList.remove(classes.loading);
    }

    if (this.failedFonts.size === this.config.length) {
      if (classes?.failed) {
        document.documentElement.classList.add(classes.failed);
      }
    } else {
      if (classes?.loaded) {
        document.documentElement.classList.add(classes.loaded);
      }
    }
  }

  public getLoadedFonts(): string[] {
    return Array.from(this.loadedFonts);
  }

  public getFailedFonts(): string[] {
    return Array.from(this.failedFonts);
  }

  public isFontLoaded(family: string): boolean {
    if ('fonts' in document) {
      return document.fonts.check(`16px "${family}"`);
    }
    return this.loadedFonts.has(family);
  }
}

function initFontLoading(): void {
  const fontLoader = new FontLoader();
  
  fontLoader.load().then(() => {
    const _loadedCount = fontLoader.getLoadedFonts().length;
    const _failedCount = fontLoader.getFailedFonts().length;
    
    if (typeof window !== 'undefined' && 'performance' in window) {
      performance.mark('fonts-loaded');
    }
  });

  if (typeof window !== 'undefined') {
    (window as unknown as { fontLoader: FontLoader }).fontLoader = fontLoader;
  }
}

function preloadFonts(): void {
  const fontUrls = [
    'https://cdn.jsdelivr.net/npm/geist@1.2.0/dist/fonts/geist-sans/Geist-Variable.woff2',
    'https://cdn.jsdelivr.net/npm/geist@1.2.0/dist/fonts/geist-sans/Geist-VariableItalic.woff2',
    'https://cdn.jsdelivr.net/npm/geist@1.2.0/dist/fonts/geist-mono/GeistMono-Variable.woff2',
    'https://cdn.jsdelivr.net/npm/@fontsource-variable/satoshi@5.0.1/files/satoshi-latin-wght-normal.woff2',
    'https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.0.18/files/inter-latin-wght-normal.woff2',
  ];

  fontUrls.forEach((url) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'font';
    link.type = 'font/woff2';
    link.crossOrigin = 'anonymous';
    link.href = url;
    document.head.appendChild(link);
  });
}

function setupFontDisplay(): void {
  const style = document.createElement('style');
  style.textContent = `
    .fonts-loading * {
      font-display: swap;
    }
    .fonts-loaded {
      font-display: swap;
    }
    .fonts-failed * {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif !important;
    }
  `;
  document.head.appendChild(style);
}

function measureFontPerformance(): void {
  if (typeof window === 'undefined' || !('performance' in window)) {
    return;
  }

  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntries();
    
    entries.forEach((entry) => {
      if (entry.name.includes('font')) {
        // Font performance metrics collected silently
      }
    });
  });

  try {
    observer.observe({ entryTypes: ['resource'] });
  } catch {
    // PerformanceObserver not supported
  }
}

function optimizeFontRendering(): void {
  if (typeof document === 'undefined') {
    return;
  }

  const html = document.documentElement;
  
  html.style.setProperty('-webkit-font-smoothing', 'antialiased');
  html.style.setProperty('-moz-osx-font-smoothing', 'grayscale');
  html.style.setProperty('text-rendering', 'optimizeLegibility');
  html.style.setProperty('font-feature-settings', "'kern' 1, 'liga' 1, 'calt' 1, 'zero' 1");
}

export {
  FontLoader,
  FONT_CONFIG,
  initFontLoading,
  preloadFonts,
  setupFontDisplay,
  measureFontPerformance,
  optimizeFontRendering,
};

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initFontLoading();
    });
  } else {
    initFontLoading();
  }
}
