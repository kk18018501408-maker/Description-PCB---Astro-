import { useState, useEffect, useRef } from 'react';

interface CustomerServiceProps {
  lang: string;
}

export default function CustomerService({ lang }: CustomerServiceProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  const isZh = lang === 'zh';

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowQR(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setShowQR(false);
  };

  const toggleQR = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowQR(!showQR);
  };

  return (
    <div className={`floating-widgets ${isVisible ? 'visible' : ''}`} ref={widgetRef}>
      <div className="customer-service-widget">
        <div className={`cs-menu ${isOpen ? 'active' : ''}`}>
          <a href="tel:400-888-8888" className="cs-menu-item phone">
            <div className="cs-menu-item-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="cs-menu-item-content">
              <span className="cs-menu-item-title">{isZh ? '电话咨询' : 'Phone'}</span>
              <span className="cs-menu-item-desc">400-888-8888</span>
            </div>
          </a>
          
          <a href="#" className="cs-menu-item wechat" onClick={toggleQR}>
            <div className="cs-menu-item-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8.5 10a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="currentColor"/>
                <path d="M12.5 10a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="currentColor"/>
                <path d="M15.5 14a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="currentColor"/>
                <path d="M19.5 14a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="currentColor"/>
                <path d="M9 18c-3.866 0-7-2.686-7-6s3.134-6 7-6c.94 0 1.838.162 2.667.458C12.536 4.366 15.014 3 18 3c3.866 0 7 2.686 7 6s-3.134 6-7 6c-.94 0-1.838-.162-2.667-.458C14.464 16.634 11.986 18 9 18z" stroke="currentColor"/>
              </svg>
            </div>
            <div className="cs-menu-item-content">
              <span className="cs-menu-item-title">{isZh ? '微信咨询' : 'WeChat'}</span>
              <span className="cs-menu-item-desc">{isZh ? '扫码添加客服' : 'Scan to add'}</span>
            </div>
          </a>
          
          <a href={isZh ? '/contact' : `/${lang}/contact`} className="cs-menu-item email">
            <div className="cs-menu-item-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <div className="cs-menu-item-content">
              <span className="cs-menu-item-title">{isZh ? '在线留言' : 'Message'}</span>
              <span className="cs-menu-item-desc">{isZh ? '提交您的需求' : 'Submit request'}</span>
            </div>
          </a>
        </div>
        
        <div className={`cs-qr-popup ${showQR ? 'active' : ''}`}>
          <div className="cs-qr-popup-title">{isZh ? '微信扫码咨询' : 'Scan WeChat QR'}</div>
          <div className="cs-qr-popup-img">
            <span>{isZh ? '微信二维码' : 'WeChat QR Code'}</span>
          </div>
        </div>
        
        <button 
          className={`cs-main-btn ${isOpen ? 'active' : ''}`} 
          onClick={toggleMenu}
          aria-label="Customer Service"
        >
          <span className="cs-badge">1</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
