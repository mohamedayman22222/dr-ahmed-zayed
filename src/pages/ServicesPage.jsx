import { ArrowUpRight, Check, Leaf, Activity } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { services } from '../data/siteData.js'
import { FinalCTA, PageIntro, SectionHeading } from '../components/Shared.jsx'

export function ServicesPage() {
  const { t, isArabic } = useLanguage()
  const arNames = {
    nutrition: ['إدارة الوزن', 'زيادة الوزن الصحية', 'التغذية الرياضية', 'التغذية العلاجية', 'خطط تغذية مخصصة'],
    therapy: ['تأهيل آلام الظهر', 'تأهيل الإصابات الرياضية', 'علاج آلام الرقبة', 'التأهيل بعد الجراحة', 'تحسين الحركة والمرونة'],
  }
  const arDescs = {
    nutrition: ['دعم مستدام وعادات غذائية مشجعة وأهداف واقعية.', 'إرشادات تغذوية لزيادة الوزن تدريجيًا وبطريقة صحية.', 'إرشادات لدعم احتياجاتك الغذائية ونشاطك الرياضي.', 'دعم تغذوي يراعي احتياجاتك الصحية الفردية.', 'خطة عملية تناسب تفضيلاتك وروتينك اليومي.'],
    therapy: ['حركة موجهة ودعم فردي لتحسين الراحة والوظيفة.', 'نهج تدريجي قائم على الحركة للعودة إلى النشاط.', 'تقييم واستراتيجيات عملية لدعم حركة الرقبة وراحتها.', 'دعم حركي بإشراف مختص يتناسب مع خطة التعافي.', 'تمارين شخصية لتعزيز الثقة بالحركة اليومية.'],
  }
  return <>
    <PageIntro title={t('servicesPageTitle')} text={t('servicesPageSub')} />
    <section className="detailed-services section-pad"><div className="section-inner">{services.map((group, index) => {
      const Icon = index === 0 ? Leaf : Activity
      return <article className={`service-detail ${index % 2 ? 'reverse' : ''}`} key={group.id}>
        <div className="service-detail-image"><img src={group.image} alt={index === 0 ? 'Fresh produce in a nourishing food arrangement' : 'A welcoming physical therapy clinic'} loading="lazy" /><span className="detail-index">0{index + 1} / 02</span></div>
        <div className="service-detail-copy"><span className="eyebrow"><Icon size={15} />{index === 0 ? t('nutrition') : t('therapy')}</span><h2>{index === 0 ? t('nutrition') : t('therapy')}</h2><p className="service-detail-intro">{index === 0 ? t('nutritionIntro') : t('therapyIntro')}</p>
          <div className="individual-services">{group.items.map((service, i) => <div className="individual-service" key={service.title}><span className="individual-check"><Check size={14} /></span><div><h3>{isArabic ? arNames[group.id][i] : service.title}</h3><p>{isArabic ? arDescs[group.id][i] : service.description}</p></div></div>)}</div>
          <Link className="button button-dark" to="/book">{t('requestVisit')} <ArrowUpRight size={16} /></Link>
        </div>
      </article>
    })}</div></section>
    <section className="service-disclaimer section-pad section-tint"><div><SectionHeading eyebrow={t('benefitLabel')} title={isArabic ? 'رعاية شخصية، لا حلول جاهزة.' : 'Individual care, never one-size-fits-all.'} text={isArabic ? 'تعتمد ملاءمة كل خدمة على احتياجاتك الصحية. ناقش الخيارات مع مختص مؤهل قبل بدء أي خطة.' : 'The suitability of each service depends on your individual health needs. Discuss options with a qualified professional before starting a plan.'} /></div></section>
    <FinalCTA />
  </>
}
