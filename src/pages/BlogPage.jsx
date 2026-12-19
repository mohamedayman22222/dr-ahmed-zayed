import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { articles } from '../data/siteData.js'
import { FinalCTA, PageIntro } from '../components/Shared.jsx'

const arArticles = [
  ['عادات يومية لغذاء متوازن', 'خطوات بسيطة تجعل تناول الطعام المتوازن أسهل وأكثر واقعية.'],
  ['فهم مؤشر كتلة الجسم', 'دليل مبسط لفهم هذا المؤشر الصحي الشائع بحذر ووعي.'],
  ['كيف يدعم العلاج الطبيعي الحركة اليومية', 'اكتشف كيف تساعد الحركة الموجهة في تعزيز الثقة والقدرة الحركية.'],
  ['طرق يومية للعناية بظهرك', 'مقدمة مطمئنة وواقعية عن الحركة وصحة الظهر.'],
  ['مبادئ التغذية الرياضية', 'مبادئ بسيطة لتغذية النشاط البدني بعيدًا عن التعقيد.'],
]

export function BlogPage() {
  const { t, isArabic } = useLanguage()
  return <>
    <PageIntro title={t('blogTitle')} text={t('blogSub')} />
    <section className="blog-listing section-pad"><div className="section-inner"><div className="article-grid blog-grid">{articles.map((article, i) => <article className="article-card" key={article.slug}><Link to={`/blog/${article.slug}`} className="article-image"><img src={article.image} alt="" loading="lazy" /><span className="article-arrow"><ArrowUpRight size={17} /></span></Link><div className="article-card-body"><div className="article-meta"><span className="eyebrow">{isArabic ? ['التغذية', 'الصحة', 'الحركة', 'الحركة', 'التغذية'][i] : article.category}</span><span><Clock3 size={13} />{article.read}</span></div><h2><Link to={`/blog/${article.slug}`}>{isArabic ? arArticles[i][0] : article.title}</Link></h2><p>{isArabic ? arArticles[i][1] : article.excerpt}</p><Link className="text-link" to={`/blog/${article.slug}`}>{t('articleRead')} <ArrowUpRight size={15} /></Link></div></article>)}</div><p className="education-note">{t('generalInfo')}</p></div></section>
    <FinalCTA />
  </>
}

export function ArticlePage() {
  const { slug } = useParams()
  const { t, isArabic } = useLanguage()
  const index = articles.findIndex((entry) => entry.slug === slug)
  const article = articles[index]
  if (!article) return <section className="article-not-found"><h1>{t('articleMissing')}</h1><Link className="text-link" to="/blog">{t('backArticles')} <ArrowRight size={16} /></Link></section>
  const arTitles = arArticles[index]
  const arBodies = [
    'لا يحتاج تناول الطعام الصحي إلى تعقيد. ابدأ بعادات صغيرة ومرنة تناسب روتينك: نوّع اختياراتك، واحتفظ بخيارات مغذية سهلة، واترك مساحة للاستمتاع بالطعام. تختلف الاحتياجات من شخص لآخر، ويساعدك المختص المؤهل في العثور على نهج مناسب لك.',
    'يقارن مؤشر كتلة الجسم الوزن بالطول ويمكن استخدامه كمؤشر عام للفحص. لكنه ليس تشخيصًا ولا يقيس تكوين الجسم أو الصحة العامة مباشرة. العمر والكتلة العضلية والتاريخ الصحي وعوامل أخرى مهمة. ناقش استفساراتك الصحية مع مختص مؤهل.',
    'قد يساعد العلاج الطبيعي الأشخاص على تحقيق أهداف تتعلق بالحركة والراحة والوظائف اليومية. يستطيع المختص تقييم احتياجاتك وتوجيهك إلى تمارين مناسبة. الرعاية فردية؛ وما يناسب شخصًا قد لا يناسب غيره. استشر مختصًا قبل بدء برنامج تأهيلي جديد.',
    'تتأثر راحة الظهر بعوامل عديدة ولا توجد استراتيجية واحدة تناسب الجميع. قد تفيد بعض الأشخاص الحركة المريحة المنتظمة وتوزيع الأنشطة وأخذ استراحات من الجلوس المطول. استشر مختصًا صحيًا بشأن الأعراض المستمرة أو الشديدة أو المقلقة.',
    'تختلف احتياجات التغذية الرياضية بحسب الشخص والنشاط والعوامل الصحية الفردية. قد تكون الوجبات المنتظمة وشرب الماء بشكل مناسب والتغذية الكافية نقطة بداية مفيدة. المكملات ليست ضرورية للجميع. استشر مختص تغذية للحصول على نصيحة شخصية.',
  ]
  return <>
    <article className="article-reading"><Link className="article-back" to="/blog"><ArrowLeft size={16} />{t('backArticles')}</Link><div className="article-reading-heading"><span className="eyebrow">{isArabic ? ['التغذية', 'الصحة', 'الحركة', 'الحركة', 'التغذية'][index] : article.category} · {article.read}</span><h1>{isArabic ? arTitles[0] : article.title}</h1><p>{isArabic ? arTitles[1] : article.excerpt}</p></div><div className="article-reading-image"><img src={article.image} alt="" /><span>{t('generalInfo')}</span></div><div className="article-body"><p>{isArabic ? arBodies[index] : article.body}</p><p>{t('generalInfo')}</p><Link className="button button-dark" to="/book">{t('requestVisit')} <ArrowUpRight size={16} /></Link></div></article><FinalCTA />
  </>
}
