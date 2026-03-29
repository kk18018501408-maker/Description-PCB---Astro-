import { useEffect, useState } from 'react';
import { languages, defaultLang, ui, useTranslationsClient } from '../i18n/ui';

interface FooterProps {
  lang: string;
}

export default function Footer({ lang }: FooterProps) {
  const t = useTranslationsClient(lang);
  const isZh = lang === 'zh';
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getLocalizedPath = (path: string) => {
    if (lang === defaultLang) {
      return path;
    }
    return `/${lang}${path}`;
  };

  const productLinks = [
    { href: '/products/hdi', label: isZh ? 'HDI高密度互连板' : 'HDI Board' },
    { href: '/products/any-layer-hdi', label: isZh ? '任意阶HDI板' : 'Any-Layer HDI' },
    { href: '/products/slp', label: isZh ? 'SLP类载板' : 'SLP Substrate' },
    { href: '/products/ic-substrate', label: isZh ? 'IC载板' : 'IC Substrate' },
    { href: '/products/multilayer', label: isZh ? '高密度多层PCB' : 'Multilayer PCB' },
  ];

  const aboutLinks = [
    { href: '/about', label: isZh ? '公司简介' : 'Company Profile' },
    { href: '/factory', label: isZh ? '工厂展示' : 'Factory' },
    { href: '/news', label: isZh ? '新闻资讯' : 'News' },
    { href: '/solutions', label: isZh ? '解决方案' : 'Solutions' },
    { href: '/careers', label: isZh ? '人才招聘' : 'Careers' },
  ];

  const supportLinks = [
    { href: '/quote', label: isZh ? '在线报价' : 'Online Quote' },
    { href: '/downloads', label: isZh ? '下载中心' : 'Downloads' },
    { href: '/technology', label: isZh ? '技术能力' : 'Technology' },
    { href: '/contact', label: isZh ? '联系我们' : 'Contact Us' },
  ];

  const contactInfo = [
    { 
      icon: 'phone', 
      label: isZh ? '服务热线' : 'Hotline', 
      value: '400-888-8888',
      href: 'tel:400-888-8888'
    },
    { 
      icon: 'mail', 
      label: isZh ? '电子邮箱' : 'Email', 
      value: 'sales@hdi-pcb.com',
      href: 'mailto:sales@hdi-pcb.com'
    },
    { 
      icon: 'mapPin', 
      label: isZh ? '公司地址' : 'Address', 
      value: isZh ? '深圳市宝安区西乡街道' : 'Bao\'an District, Shenzhen',
      href: getLocalizedPath('/contact')
    },
  ];

  const socialLinks = [
    { icon: 'linkedin', href: '#', label: 'LinkedIn' },
    { icon: 'twitter', href: '#', label: 'Twitter' },
    { icon: 'facebook', href: '#', label: 'Facebook' },
    { icon: 'youtube', href: '#', label: 'YouTube' },
  ];

  const certifications = [
    { icon: 'shield', label: 'ISO 9001' },
    { icon: 'award', label: 'IATF 16949' },
    { icon: 'checkCircle', label: 'UL Certified' },
  ];

  const renderIcon = (name: string, className: string = '') => {
    const icons: Record<string, JSX.Element> = {
      phone: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      ),
      mail: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      mapPin: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      linkedin: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
          <rect x="2" y="9" width="4" height="12"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
      twitter: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
        </svg>
      ),
      facebook: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      ),
      youtube: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
        </svg>
      ),
      shield: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      award: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>
      ),
      checkCircle: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      ),
      arrowUp: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="19" x2="12" y2="5"/>
          <polyline points="5 12 12 5 19 12"/>
        </svg>
      ),
      send: (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      ),
    };

    return icons[name] || null;
  };

  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <line x1="7" y1="8" x2="17" y2="8" stroke="currentColor" strokeWidth="2"/>
                    <line x1="7" y1="12" x2="17" y2="12" stroke="currentColor" strokeWidth="2"/>
                    <line x1="7" y1="16" x2="12" y2="16" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <span className="footer-logo-text">HDIPCB</span>
              </div>
              <p className="footer-description">
                {isZh 
                  ? '专业高密度PCB制造商，拥有18年行业经验，服务全球5000+企业客户。专注于HDI、SLP、IC载板等高端电路板研发与生产。' 
                  : 'Professional high-density PCB manufacturer with 18 years of experience, serving 5000+ enterprise customers worldwide. Specializing in HDI, SLP, IC substrate and other high-end circuit boards.'}
              </p>
              
              {/* Social Links */}
              <div className="footer-social">
                {socialLinks.map((social) => (
                  <a 
                    key={social.icon}
                    href={social.href} 
                    className="footer-social-link"
                    aria-label={social.label}
                  >
                    {renderIcon(social.icon)}
                  </a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="footer-newsletter">
                <div className="footer-newsletter-title">
                  {isZh ? '订阅新闻' : 'Newsletter'}
                </div>
                <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="email" 
                    className="footer-newsletter-input"
                    placeholder={isZh ? '输入您的邮箱' : 'Enter your email'}
                  />
                  <button type="submit" className="footer-newsletter-btn" aria-label="Subscribe">
                    {renderIcon('send')}
                  </button>
                </form>
              </div>
            </div>

            {/* Products Column */}
            <div className="footer-column">
              <h4 className="footer-column-title">{isZh ? '产品服务' : 'Products'}</h4>
              <div className="footer-links">
                {productLinks.map((link) => (
                  <a key={link.href} href={getLocalizedPath(link.href)} className="footer-link">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* About Column */}
            <div className="footer-column">
              <h4 className="footer-column-title">{isZh ? '关于我们' : 'About Us'}</h4>
              <div className="footer-links">
                {aboutLinks.map((link) => (
                  <a key={link.href} href={getLocalizedPath(link.href)} className="footer-link">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Support Column */}
            <div className="footer-column">
              <h4 className="footer-column-title">{isZh ? '支持与服务' : 'Support'}</h4>
              <div className="footer-links">
                {supportLinks.map((link) => (
                  <a key={link.href} href={getLocalizedPath(link.href)} className="footer-link">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Column */}
            <div className="footer-column">
              <h4 className="footer-column-title">{isZh ? '联系方式' : 'Contact'}</h4>
              <div className="footer-links">
                {contactInfo.map((contact) => (
                  <a key={contact.icon} href={contact.href} className="footer-contact-item">
                    <div className="footer-contact-icon">
                      {renderIcon(contact.icon)}
                    </div>
                    <div className="footer-contact-content">
                      <span className="footer-contact-label">{contact.label}</span>
                      <span className="footer-contact-value">{contact.value}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="footer-certifications">
            {certifications.map((cert) => (
              <div key={cert.icon} className="footer-certification">
                {renderIcon(cert.icon)}
                <span>{cert.label}</span>
              </div>
            ))}
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <p className="footer-copyright">
              © {new Date().getFullYear()} HDIPCB. {isZh ? '保留所有权利。' : 'All rights reserved.'}
            </p>
            <div className="footer-legal">
              <a href={getLocalizedPath('/privacy')} className="footer-legal-link">
                {isZh ? '隐私政策' : 'Privacy Policy'}
              </a>
              <a href={getLocalizedPath('/terms')} className="footer-legal-link">
                {isZh ? '使用条款' : 'Terms of Use'}
              </a>
              <a href="/sitemap.xml" className="footer-legal-link">
                {isZh ? '网站地图' : 'Sitemap'}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button 
        className={`footer-back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label={isZh ? '回到顶部' : 'Back to top'}
      >
        {renderIcon('arrowUp')}
      </button>
    </>
  );
}
