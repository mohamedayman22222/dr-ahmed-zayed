import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Activity, ArrowUpRight, Menu, X } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'

export function Navbar() {
  const { t, language, setLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const links = [
    ['/', t('home')], ['/about', t('about')], ['/services', t('services')],
    ['/blog', t('blog')], ['/contact', t('contact')],
  ]
  const closeMenu = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Dr. Ahmed Zayed home">
          <span className="brand-mark"><Activity size={21} strokeWidth={2.2} /></span>
          <span className="brand-name">Dr. Ahmed Zayed<span>YOUR HEALTH. YOUR BALANCE.</span></span>
        </Link>
        <button className="mobile-toggle icon-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          <div className="nav-links">{links.map(([href, label]) => <NavLink key={href} to={href} end={href === '/'} onClick={closeMenu}>{label}</NavLink>)}</div>
          <div className="nav-actions">
            <button className="language-toggle" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} aria-label={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}>
              {language === 'en' ? 'عربي' : 'English'}
            </button>
            <Link className="button button-dark nav-book" to="/book" onClick={closeMenu}>{t('book')} <ArrowUpRight size={15} /></Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/"><span className="brand-mark"><Activity size={21} /></span><span className="brand-name">Dr. Ahmed Zayed<span>YOUR HEALTH. YOUR BALANCE.</span></span></Link>
          <p>{t('heroText')}</p>
        </div>
        <div className="footer-column"><span className="footer-heading">{t('services')}</span><Link to="/services">{t('nutrition')}</Link><Link to="/services">{t('therapy')}</Link><Link to="/blog">{t('blog')}</Link></div>
        <div className="footer-column"><span className="footer-heading">{t('contact')}</span><Link to="/contact">{t('location')}</Link><a href="tel:+10000000000">+1 (000) 000-0000</a><a href="mailto:hello@drbalance.example">hello@drbalance.example</a></div>
        <Link className="footer-cta" to="/book">{t('requestVisit')} <ArrowUpRight size={17} /></Link>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Dr. Balance · Fictional demo clinic</span><span>Professional website concept · All profile details are placeholders</span></div>
    </footer>
  )
}

export function SiteLayout() {
  return <><Navbar /><main><Outlet /></main><Footer /></>
}
