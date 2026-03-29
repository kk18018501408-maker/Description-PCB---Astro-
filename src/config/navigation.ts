export interface MenuItem {
  id: string;
  title: string;
  titleEn: string;
  href?: string;
  description?: string;
  descriptionEn?: string;
  icon?: string;
  badge?: string;
  children?: MenuItem[];
  featured?: boolean;
  newTab?: boolean;
}

export const navigationConfig: MenuItem[] = [
  {
    id: 'home',
    title: '首页',
    titleEn: 'Home',
    href: '/',
  },
  {
    id: 'products',
    title: '产品服务',
    titleEn: 'Products',
    href: '/products',
    children: [
      {
        id: 'products-hdi',
        title: 'HDI系列',
        titleEn: 'HDI Series',
        description: '高密度互连技术',
        descriptionEn: 'High-density interconnect technology',
        children: [
          {
            id: 'hdi-board',
            title: 'HDI高密度互连板',
            titleEn: 'HDI Board',
            href: '/products/hdi',
            description: '微盲孔技术，更高布线密度',
            descriptionEn: 'Micro-blind via for higher density',
            icon: 'chip',
          },
          {
            id: 'any-layer-hdi',
            title: '任意阶HDI板',
            titleEn: 'Any-Layer HDI',
            href: '/products/any-layer-hdi',
            description: '任意层互连，灵活布线',
            descriptionEn: 'Any-layer interconnect for flexible routing',
            icon: 'layers',
          },
        ],
      },
      {
        id: 'products-substrate',
        title: '载板系列',
        titleEn: 'Substrate Series',
        description: '芯片封装基板',
        descriptionEn: 'IC packaging substrate',
        children: [
          {
            id: 'slp-board',
            title: 'SLP类载板',
            titleEn: 'SLP Substrate',
            href: '/products/slp',
            description: '智能手机核心载板技术',
            descriptionEn: 'Core substrate for smartphones',
            icon: 'phone',
          },
          {
            id: 'ic-substrate',
            title: 'IC载板',
            titleEn: 'IC Substrate',
            href: '/products/ic-substrate',
            description: '芯片封装基板解决方案',
            descriptionEn: 'IC packaging substrate solutions',
            icon: 'cpu',
          },
        ],
      },
      {
        id: 'products-pcb',
        title: 'PCB系列',
        titleEn: 'PCB Series',
        description: '多层电路板',
        descriptionEn: 'Multi-layer circuit boards',
        children: [
          {
            id: 'multilayer-pcb',
            title: '高密度多层PCB',
            titleEn: 'Multilayer PCB',
            href: '/products/multilayer',
            description: '10-32层高密度电路板',
            descriptionEn: '10-32 layer high-density boards',
            icon: 'board',
          },
        ],
      },
    ],
  },
  {
    id: 'solutions',
    title: '解决方案',
    titleEn: 'Solutions',
    href: '/solutions',
    children: [
      {
        id: 'solutions-compute',
        title: '计算与数据中心',
        titleEn: 'Computing & Data Center',
        description: '高性能计算平台',
        descriptionEn: 'High-performance computing',
        children: [
          {
            id: 'ai-server',
            title: 'AI服务器',
            titleEn: 'AI Server',
            href: '/solutions/ai-server',
            description: '人工智能计算平台',
            descriptionEn: 'AI computing platform',
          },
          {
            id: 'data-center',
            title: '数据中心',
            titleEn: 'Data Center',
            href: '/solutions/data-center',
            description: '云计算基础设施',
            descriptionEn: 'Cloud infrastructure',
          },
        ],
      },
      {
        id: 'solutions-auto',
        title: '汽车电子',
        titleEn: 'Automotive Electronics',
        description: '智能驾驶系统',
        descriptionEn: 'Autonomous driving',
        children: [
          {
            id: 'automotive',
            title: '汽车电子',
            titleEn: 'Automotive',
            href: '/solutions/automotive',
            description: '智能驾驶解决方案',
            descriptionEn: 'Autonomous driving solutions',
          },
          {
            id: 'ev-bms',
            title: '新能源汽车',
            titleEn: 'EV-BMS',
            href: '/solutions/ev-bms',
            description: '电池管理系统',
            descriptionEn: 'Battery Management System',
          },
        ],
      },
      {
        id: 'solutions-comm',
        title: '通信设备',
        titleEn: 'Communication',
        description: '新一代通信技术',
        descriptionEn: 'Next-gen communication',
        children: [
          {
            id: '5g-communication',
            title: '5G通信',
            titleEn: '5G Communication',
            href: '/solutions/5g-communication',
            description: '新一代通信技术',
            descriptionEn: 'Next-gen communication',
          },
          {
            id: 'base-station',
            title: '基站设备',
            titleEn: 'Base Station',
            href: '/solutions/base-station',
            description: '通信基站解决方案',
            descriptionEn: 'Telecom base station solutions',
          },
        ],
      },
      {
        id: 'solutions-medical',
        title: '医疗与消费电子',
        titleEn: 'Medical & Consumer',
        description: '医疗与可穿戴设备',
        descriptionEn: 'Medical & wearable devices',
        children: [
          {
            id: 'medical',
            title: '医疗设备',
            titleEn: 'Medical',
            href: '/solutions/medical',
            description: '医疗电子解决方案',
            descriptionEn: 'Medical electronics',
          },
          {
            id: 'wearable',
            title: '可穿戴设备',
            titleEn: 'Wearable',
            href: '/solutions/wearable',
            description: '智能穿戴电子产品',
            descriptionEn: 'Smart wearable devices',
          },
        ],
      },
    ],
  },
  {
    id: 'technology',
    title: '技术能力',
    titleEn: 'Technology',
    href: '/technology',
    children: [
      {
        id: 'tech-process',
        title: '核心工艺',
        titleEn: 'Core Process',
        description: '先进制造工艺',
        descriptionEn: 'Advanced manufacturing',
        children: [
          {
            id: 'tech-hdi',
            title: 'HDI技术',
            titleEn: 'HDI Technology',
            href: '/technology#hdi',
            description: '高密度互连技术',
            descriptionEn: 'High-density interconnect',
          },
          {
            id: 'tech-msap',
            title: 'mSAP/SAP工艺',
            titleEn: 'mSAP/SAP Process',
            href: '/technology#msap',
            description: '超细线路工艺',
            descriptionEn: 'Ultra-fine line process',
          },
        ],
      },
      {
        id: 'tech-control',
        title: '质量控制',
        titleEn: 'Quality Control',
        description: '严格质检体系',
        descriptionEn: 'Strict QC system',
        children: [
          {
            id: 'tech-impedance',
            title: '阻抗控制',
            titleEn: 'Impedance Control',
            href: '/technology#impedance',
            description: '信号完整性保障',
            descriptionEn: 'Signal integrity',
          },
          {
            id: 'tech-surface',
            title: '表面处理',
            titleEn: 'Surface Finish',
            href: '/technology#surface',
            description: '多种表面工艺',
            descriptionEn: 'Multiple finishes',
          },
        ],
      },
    ],
  },
  {
    id: 'factory',
    title: '工厂展示',
    titleEn: 'Factory',
    href: '/factory',
    children: [
      {
        id: 'factory-overview',
        title: '工厂概览',
        titleEn: 'Factory Overview',
        href: '/factory#overview',
        description: '生产基地介绍',
        descriptionEn: 'Production base introduction',
      },
      {
        id: 'factory-production',
        title: '生产线',
        titleEn: 'Production Lines',
        href: '/factory#production',
        description: '先进生产设备',
        descriptionEn: 'Advanced equipment',
      },
      {
        id: 'factory-quality',
        title: '质量控制',
        titleEn: 'Quality Control',
        href: '/factory#quality',
        description: '严格质检体系',
        descriptionEn: 'Strict QC system',
      },
      {
        id: 'factory-certification',
        title: '认证资质',
        titleEn: 'Certifications',
        href: '/factory#certification',
        description: '国际认证标准',
        descriptionEn: 'International standards',
      },
    ],
  },
  {
    id: 'about',
    title: '关于我们',
    titleEn: 'About Us',
    href: '/about',
    children: [
      {
        id: 'about-intro',
        title: '公司简介',
        titleEn: 'Company Intro',
        href: '/about#intro',
        description: '了解HDIPCB',
        descriptionEn: 'Learn about HDIPCB',
      },
      {
        id: 'about-history',
        title: '发展历程',
        titleEn: 'History',
        href: '/about#history',
        description: '公司发展里程碑',
        descriptionEn: 'Company milestones',
      },
      {
        id: 'about-honor',
        title: '荣誉资质',
        titleEn: 'Certifications',
        href: '/about#honor',
        description: '资质认证',
        descriptionEn: 'Certifications',
      },
      {
        id: 'quality-assurance',
        title: '质量保证',
        titleEn: 'Quality Assurance',
        href: '/quality-assurance',
        description: '质量管理体系',
        descriptionEn: 'Quality management system',
      },
      {
        id: 'news',
        title: '新闻中心',
        titleEn: 'News Center',
        href: '/news',
        description: '公司动态',
        descriptionEn: 'Company news',
      },
      {
        id: 'careers',
        title: '招贤纳士',
        titleEn: 'Careers',
        href: '/careers',
        description: '加入我们',
        descriptionEn: 'Join us',
      },
    ],
  },
  {
    id: 'contact',
    title: '联系我们',
    titleEn: 'Contact',
    href: '/contact',
    children: [
      {
        id: 'contact-headquarters',
        title: '总部联系',
        titleEn: 'Headquarters',
        href: '/contact#headquarters',
        description: '公司总部地址',
        descriptionEn: 'Company HQ address',
      },
      {
        id: 'contact-sales',
        title: '销售咨询',
        titleEn: 'Sales Inquiry',
        href: '/contact#sales',
        description: '商务合作洽谈',
        descriptionEn: 'Business cooperation',
      },
      {
        id: 'contact-support',
        title: '技术支持',
        titleEn: 'Technical Support',
        href: '/contact#support',
        description: '工程技术支持',
        descriptionEn: 'Engineering support',
      },
      {
        id: 'quote',
        title: '在线询价',
        titleEn: 'Request Quote',
        href: '/quote',
        description: '快速获取报价',
        descriptionEn: 'Get quick quote',
        featured: true,
      },
    ],
  },
];

export function getLocalizedTitle(item: MenuItem, lang: string): string {
  return lang === 'en' ? item.titleEn : item.title;
}

export function getLocalizedDescription(item: MenuItem, lang: string): string | undefined {
  if (!item.description && !item.descriptionEn) return undefined;
  return lang === 'en' ? item.descriptionEn : item.description;
}

export function findMenuItemById(items: MenuItem[], id: string): MenuItem | null {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findMenuItemById(item.children, id);
      if (found) return found;
    }
  }
  return null;
}

export function findMenuItemByHref(items: MenuItem[], href: string): MenuItem | null {
  for (const item of items) {
    if (item.href === href) return item;
    if (item.children) {
      const found = findMenuItemByHref(item.children, href);
      if (found) return found;
    }
  }
  return null;
}

export function getBreadcrumbPath(items: MenuItem[], href: string, path: MenuItem[] = []): MenuItem[] | null {
  for (const item of items) {
    const newPath = [...path, item];
    if (item.href === href) {
      return newPath;
    }
    if (item.children) {
      const found = getBreadcrumbPath(item.children, href, newPath);
      if (found) return found;
    }
  }
  return null;
}
