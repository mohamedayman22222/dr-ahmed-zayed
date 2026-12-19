import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { articles } from '../data/siteData.js'
import { BMIWidget, BenefitsGrid, FAQ, FinalCTA, JourneySteps, reveal, SectionHeading, ServiceCards, Testimonials } from '../components/Shared.jsx'

export function HomePage() {
  const { t, isArabic } = useLanguage()
  return <>
    <section className="hero">
      <div className="hero-inner">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}>
          <motion.span className="eyebrow" variants={reveal}><span className="eyebrow-dot" />{t('heroKicker')}</motion.span>
          <motion.h1 variants={reveal} dangerouslySetInnerHTML={{ __html: t('heroTitle') }} />
          <motion.p className="hero-arabic" variants={reveal}>{t('heroArabic')}</motion.p>
          <motion.p className="hero-description" variants={reveal}>{t('heroText')}</motion.p>
          <motion.div className="hero-actions" variants={reveal}><Link to="/book" className="button button-dark">{t('bookVisit')} <ArrowUpRight size={16} /></Link><Link to="/services" className="button button-outline">{t('explore')} <ArrowRight size={16} /></Link></motion.div>
          <motion.div className="hero-proof" variants={reveal}><span className="proof-icon"><BadgeCheck size={18} /></span><span>{t('demoBadge')}</span></motion.div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          <div className="hero-image-frame"><img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1200&q=90" alt="Illustrative portrait of a male healthcare professional for the fictional clinic demo" fetchPriority="high" /><div className="image-caption"><span className="caption-line" /><span>CARE, WITH YOU IN MIND</span></div></div>
          <div className="hero-float-card"><span className="float-icon"><BadgeCheck size={19} /></span><span><strong>{isArabic ? 'الدكتور أحمد زايد' : 'Dr. Ahmed Zayed'}</strong><small>{isArabic ? 'التغذية العلاجية · العلاج الطبيعي' : 'CLINICAL NUTRITION · PHYSICAL THERAPY'}</small></span></div>
          <span className="hero-vertical-label">NOURISH · MOVE · THRIVE</span><span className="hero-sun" />
        </motion.div>
        <Link className="hero-scroll" to="/about"><span>{t('scroll')}</span><ArrowDown size={16} /></Link>
      </div>
      <div className="hero-bottom-line" />
    </section>

    <section className="about-preview section-pad">
      <motion.div className="about-image-wrap" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85" alt="Healthcare professional offering attentive, one-to-one care" loading="lazy" />
        <div className="about-image-note"><span className="note-number">01</span><span>GOOD HEALTH IS<br />A JOURNEY, NOT A RACE.</span></div>
      </motion.div>
      <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
        <motion.span className="eyebrow" variants={reveal}>{t('aboutLabel')}</motion.span><motion.h2 variants={reveal}>{t('aboutTitle')}</motion.h2><motion.p variants={reveal}>{t('aboutText')}</motion.p>
        <motion.div className="about-facts" variants={reveal}><span><i>01</i>{t('nutrition')}</span><span><i>02</i>{t('therapy')}</span></motion.div>
        <motion.div variants={reveal}><Link className="text-link" to="/about">{t('aboutMore')} <ArrowUpRight size={16} /></Link></motion.div>
      </motion.div>
    </section>

    <section className="services-preview section-pad section-tint">
      <div className="section-inner"><SectionHeading eyebrow={t('servicesLabel')} title={t('servicesTitle')} text={t('servicesText')} />
        <motion.div className="service-grid-wrap" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}><ServiceCards compact /></motion.div>
        <div className="section-link-row"><Link className="text-link" to="/services">{t('allServices')} <ArrowRight size={16} /></Link></div>
      </div>
    </section>

    <section className="why-section section-pad"><div className="section-inner"><SectionHeading eyebrow={t('whyLabel')} title={t('whyTitle')} text={t('whyText')} center />
      <motion.div className="benefit-grid-wrap" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}><BenefitsGrid /></motion.div>
    </div></section>

    <section className="journey-section section-pad section-tint"><div className="section-inner"><SectionHeading eyebrow={t('journeyLabel')} title={t('journeyTitle')} text={t('journeyText')} />
      <motion.div className="journey-grid-wrap" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.14 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}><JourneySteps /></motion.div>
    </div></section>

    <BMIWidget />

    <section className="testimonial-section section-pad"><div className="section-inner"><SectionHeading eyebrow={t('storiesLabel')} title={t('storiesTitle')} text={t('storiesText')} center />
      <motion.div className="testimonial-grid-wrap" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}><Testimonials /></motion.div>
    </div></section>

    <section className="faq-section section-pad section-tint"><div className="faq-layout"><SectionHeading eyebrow={t('faqLabel')} title={t('faqTitle')} /><FAQ /></div></section>

    <section className="journal-preview section-pad"><div className="section-inner"><div className="journal-heading"><SectionHeading eyebrow={t('blog')} title={isArabic ? 'أفكار صغيرة لصحة أفضل.' : 'Thoughts for feeling your best.'} /><Link className="text-link journal-all" to="/blog">{t('blog')} <ArrowRight size={16} /></Link></div>
      <div className="article-grid">{articles.slice(0, 3).map((article, i) => <motion.article className="article-card" key={article.slug} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.14 }} variants={reveal}><Link to={`/blog/${article.slug}`} className="article-image"><img src={article.image} alt="" loading="lazy" /><span className="article-arrow"><MoveUpRight size={17} /></span></Link><div className="article-card-body"><span className="eyebrow">{article.category} · 0{i + 1}</span><h3><Link to={`/blog/${article.slug}`}>{isArabic ? ['عادات يومية لغذاء متوازن', 'فهم مؤشر كتلة الجسم', 'دور العلاج الطبيعي في الحركة'][i] : article.title}</Link></h3><p>{isArabic ? 'نص تثقيفي عام لمساعدتك على اتخاذ خطوات واعية نحو صحة أفضل.' : article.excerpt}</p><Link className="text-link" to={`/blog/${article.slug}`}>{t('articleRead')} <ArrowUpRight size={15} /></Link></div></motion.article>)}</div>
    </div></section>
    <FinalCTA />
  </>
}
