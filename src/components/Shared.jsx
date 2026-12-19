import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardCheck, Heart, Leaf, MessageCircle, Sparkles } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { services, benefits, journey } from '../data/siteData.js'

const icons = { heart: Heart, clipboard: ClipboardCheck, messages: MessageCircle, sparkles: Sparkles, leaf: Leaf, activity: Activity }
export const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }

export function SectionHeading({ eyebrow, title, text, center = false }) {
  return <div className={`section-heading ${center ? 'centered' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export function ServiceCards({ compact = false }) {
  const { t, isArabic } = useLanguage()
  const visibleServices = services
  const arNames = {
    nutrition: ['إدارة الوزن', 'زيادة الوزن الصحية', 'التغذية الرياضية', 'التغذية العلاجية', 'خطط تغذية مخصصة'],
    therapy: ['تأهيل آلام الظهر', 'تأهيل الإصابات الرياضية', 'علاج آلام الرقبة', 'التأهيل بعد الجراحة', 'تحسين الحركة والمرونة'],
  }
  return <div className="service-grid">{visibleServices.map((service, index) => {
    const Icon = icons[service.icon]
    return <motion.article className="service-card" key={service.id} variants={reveal}>
      <div className="service-card-image"><img src={service.image} alt={service.id === 'nutrition' ? 'Colorful fresh ingredients arranged for a nourishing meal' : 'Physical therapy care in a calm clinical setting'} loading="lazy" /><span className="service-icon"><Icon size={20} /></span></div>
      <div className="service-card-body"><span className="eyebrow">{index === 0 ? t('nutrition') : t('therapy')}</span><h3>{index === 0 ? t('nutrition') : t('therapy')}</h3>
        <p>{index === 0 ? t('nutritionIntro') : t('therapyIntro')}</p>
        {!compact && <ul className="service-list">{service.items.map((item, i) => <li key={item.title}><Check size={15} />{isArabic ? arNames[service.id][i] : item.title}</li>)}</ul>}
        <Link className="text-link" to="/services">{t('discover')} <ArrowUpRight size={15} /></Link>
      </div>
    </motion.article>
  })}</div>
}

export function BenefitsGrid() {
  const { t } = useLanguage()
  const titleKeys = ['personal', 'individual', 'followup', 'patient']
  const textKeys = ['personalText', 'individualText', 'followupText', 'patientText']
  return <div className="benefit-grid">{benefits.map((benefit, i) => {
    const Icon = icons[benefit.icon]
    return <motion.div className="benefit-card" key={benefit.title} variants={reveal}><span className="benefit-icon"><Icon size={21} /></span><h3>{t(titleKeys[i])}</h3><p>{t(textKeys[i])}</p></motion.div>
  })}</div>
}

export function JourneySteps() {
  const { t } = useLanguage()
  const titleKeys = ['assessment', 'plan', 'sessions', 'progress']
  const textKeys = ['assessmentText', 'planText', 'sessionsText', 'progressText']
  return <div className="journey-grid">{journey.map((step, i) => <motion.article className="journey-step" key={step.title} variants={reveal}><span className="step-number">0{i + 1}</span><span className="step-rule" /><h3>{t(titleKeys[i])}</h3><p>{t(textKeys[i])}</p></motion.article>)}</div>
}

export function BMIWidget() {
  const { t, isArabic } = useLanguage()
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  function calculate(event) {
    event.preventDefault()
    const h = Number(height)
    const w = Number(weight)
    if (!Number.isFinite(h) || !Number.isFinite(w) || h < 50 || h > 250 || w < 10 || w > 500) {
      setError(t('bmiInvalid'))
      setResult(null)
      return
    }
    const value = w / ((h / 100) ** 2)
    setResult({ value: value.toFixed(1), category: value < 18.5 ? 'bmiUnder' : value < 25 ? 'bmiNormal' : value < 30 ? 'bmiOver' : 'bmiObese' })
    setError('')
  }
  return <section className="bmi-section section-pad"><div className="bmi-layout"><div className="bmi-copy"><span className="eyebrow">{t('bmiLabel')}</span><h2>{t('bmiTitle')}</h2><p>{t('bmiText')}</p><div className="bmi-note"><span className="note-mark">i</span><p>{t('bmiDisclaimer')}</p></div></div>
    <form className="bmi-card" onSubmit={calculate} noValidate><span className="bmi-card-label">BODY MASS INDEX</span>
      <label>{t('height')}<span className="input-wrap"><input type="number" min="50" max="250" step="0.1" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 170" required /><span>cm</span></span></label>
      <label>{t('weight')}<span className="input-wrap"><input type="number" min="10" max="500" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 68" required /><span>kg</span></span></label>
      <button className="button button-dark button-full" type="submit">{t('bmiCalculate')} <ArrowRight size={16} /></button>
      <div className={`bmi-result ${error ? 'has-error' : ''}`} aria-live="polite">{error || (result ? <><span className="bmi-number">{result.value}</span><span>{t(result.category)}</span></> : t('bmiEnter'))}</div>
    </form></div></section>
}

export function FAQ() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  return <div className="faq-list">{[1, 2, 3, 4].map((n) => <div className={`faq-item ${active === n ? 'active' : ''}`} key={n}>
    <button className="faq-question" onClick={() => setActive(active === n ? 0 : n)} aria-expanded={active === n}><span>{t(`faq${n}`)}</span><ChevronDown size={18} /></button>
    <div className="faq-answer" aria-hidden={active !== n}><p>{t(`faq${n}a`)}</p></div>
  </div>)}</div>
}

export function Testimonials() {
  const { t, isArabic } = useLanguage()
  const stories = isArabic ? [
    ['“شعرت أن احتياجاتي وأهدافي كانت محور الاهتمام.”', 'سارة م.', 'نص توضيحي خيالي'],
    ['“كانت الخطة عملية ومناسبة لروتيني اليومي.”', 'عمر خ.', 'نص توضيحي خيالي'],
    ['“أقدّر النهج الداعم والاهتمام بالمتابعة.”', 'ليلى ن.', 'نص توضيحي خيالي'],
  ] : [
    ['“I felt listened to, and my goals were part of every conversation.”', 'Sarah M.', 'Fictional demo content'],
    ['“The plan felt practical and genuinely suited my everyday routine.”', 'Omar K.', 'Fictional demo content'],
    ['“A reassuring, thoughtful approach that kept me motivated.”', 'Layla N.', 'Fictional demo content'],
  ]
  return <div className="testimonial-grid">{stories.map(([quote, name, label], i) => <motion.article key={name} className="testimonial-card" variants={reveal}><span className="quote-mark">“</span><p>{quote}</p><div className="testimonial-person"><span className="avatar">{name[0]}</span><div><strong>{name}</strong><span>{label}</span></div><span className="story-index">0{i + 1}</span></div></motion.article>)}</div>
}

export function FinalCTA() {
  const { t } = useLanguage()
  return <section className="final-cta"><div className="final-cta-inner"><span className="eyebrow eyebrow-light">{t('finalLabel')}</span><h2>{t('finalTitle')}</h2><p>{t('finalText')}</p><Link className="button button-cream" to="/book">{t('requestVisit')} <ArrowUpRight size={16} /></Link></div><div className="cta-orb orb-one" /><div className="cta-orb orb-two" /></section>
}

export function PageIntro({ label = 'DR. BALANCE', title, text }) {
  return <section className="page-intro"><div className="page-intro-inner"><span className="eyebrow">{label}</span><h1>{title}</h1>{text && <p>{text}</p>}</div><span className="intro-decoration" aria-hidden="true"><ArrowDown size={24} /></span></section>
}
