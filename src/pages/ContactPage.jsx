import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/Shared.jsx'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { whatsappUrl } from '../utils/whatsapp.js'

export function ContactPage() {
  const { t, isArabic } = useLanguage()
  const contactItems = [
    { icon: Phone, label: t('phoneLabel'), value: '+1 (000) 000-0000', href: 'tel:+10000000000' },
    { icon: Mail, label: t('email'), value: 'hello@drbalance.example', href: 'mailto:hello@drbalance.example' },
    { icon: MapPin, label: t('location'), value: t('locationValue') },
    { icon: Clock3, label: t('workingHours'), value: t('hoursValue') },
  ]
  return <>
    <PageIntro title={t('contactTitle')} text={t('contactSub')} />
    <section className="contact-section section-pad"><div className="contact-layout"><div className="contact-copy"><span className="eyebrow">{isArabic ? 'تواصل معنا' : 'GET IN TOUCH'}</span><h2>{isArabic ? 'نحن هنا للإجابة عن استفساراتك.' : 'Here for your questions.'}</h2><p>{isArabic ? 'تواصل معنا لمناقشة الخدمة المناسبة لك. بيانات الاتصال أدناه للتوضيح في هذا النموذج.' : 'Get in touch to discuss the right service for you. Contact details below are illustrative placeholders for this demo.'}</p>
        <div className="contact-details">{contactItems.map(({ icon: Icon, label, value, href }) => <div className="contact-detail" key={label}><span className="contact-icon"><Icon size={18} /></span><div><span>{label}</span>{href ? <a href={href}>{value}</a> : <strong>{value}</strong>}</div></div>)}</div>
        <a className="button button-dark" href={whatsappUrl(isArabic ? 'مرحبًا، أود الاستفسار عن خدمات العيادة.' : 'Hello, I have a question about the clinic services.')} target="_blank" rel="noreferrer"><MessageCircle size={16} />{t('whatsapp')} <ArrowUpRight size={15} /></a>
      </div><div className="map-placeholder"><span className="map-pattern" /><span className="map-pin"><MapPin size={24} /></span><strong>{t('mapPlaceholder')}</strong><p>{t('mapText')}</p><span className="map-label">{t('locationValue')}</span><Link className="text-link" to="/book">{t('requestVisit')} <ArrowUpRight size={15} /></Link></div></div></section>
  </>
}
