import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { FinalCTA, PageIntro } from '../components/Shared.jsx'

export function ProfilePage() {
  const { t, isArabic } = useLanguage()
  const specialties = isArabic ? ['التغذية العلاجية', 'إدارة الوزن والتغذية الرياضية', 'العلاج الطبيعي والتأهيل الحركي', 'دعم الحركة والمرونة'] : ['Clinical nutrition', 'Weight management & sports nutrition', 'Physical therapy & rehabilitation', 'Movement and mobility support']
  return <>
    <PageIntro title={t('profileTitle')} text={t('profileSub')} />
    <section className="profile-section section-pad"><div className="profile-layout">
      <div className="profile-portrait"><img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1100&q=90" alt={isArabic ? 'صورة توضيحية لطبيب رجل في عرض العيادة الخيالي' : 'Illustrative male physician portrait for the fictional clinic demo'} /><span className="portrait-caption">{t('demoBadge')}</span></div>
      <div className="profile-copy"><span className="eyebrow">{t('about')}</span><h2>{isArabic ? 'الدكتور أحمد زايد' : 'Dr. Ahmed Zayed'}</h2><p>{t('bioText')}</p><p>{t('approachText')}</p>
        <div className="profile-specialties"><h3>{t('specialties')}</h3><ul>{specialties.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul></div>
        <Link className="button button-dark" to="/book">{t('requestVisit')} <ArrowUpRight size={16} /></Link>
      </div>
    </div></section>
    <section className="profile-approach section-pad section-tint"><div className="profile-approach-layout"><div><span className="eyebrow">{t('approach')}</span><h2>{isArabic ? 'خطوات صغيرة. دعم مستمر.' : 'Small steps. Steady support.'}</h2><p>{t('approachText')}</p></div><div className="credential-card"><span className="credential-icon">✳</span><h3>{t('credentials')}</h3><p>{t('credentialsText')}</p><span className="placeholder-chip">{t('qualificationPlaceholder')}</span></div></div></section>
    <section className="clinic-photo-section"><img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85" alt="Bright, welcoming clinic interior representing a demo location" loading="lazy" /><div><span className="eyebrow eyebrow-light">{isArabic ? 'مساحة ترحيبية' : 'A welcoming space'}</span><h2>{isArabic ? 'مساحة هادئة تركز على راحتك.' : 'A calm space, with your comfort in mind.'}</h2><span className="photo-caption">{isArabic ? 'صورة توضيحية لموقع العيادة' : 'Illustrative clinic photography'}</span></div></section>
    <FinalCTA />
  </>
}
