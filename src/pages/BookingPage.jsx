import { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/Shared.jsx'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { whatsappUrl } from '../utils/whatsapp.js'

function localDateString() {
  const date = new Date()
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 10)
}

export function BookingPage() {
  const { t, isArabic } = useLanguage()
  const [submitted, setSubmitted] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '', time: '', message: '' })
  const update = (event) => {
    if (event.target.name === 'phone') event.target.setCustomValidity('')
    setForm({ ...form, [event.target.name]: event.target.value })
  }
  const serviceLabel = form.service === 'nutrition' ? t('nutritionOption') : form.service === 'therapy' ? t('therapyOption') : t('eitherOption')
  const confirmation = submitted ? t('confirmationTitle').replace('{name}', submitted.name) : ''
  const whatsappMessage = submitted
    ? `${isArabic ? 'مرحبًا، أرسلت طلب موعد تجريبيًا باسم' : 'Hello, I sent a demo appointment request. My name is'} ${submitted.name}. ${isArabic ? 'الخدمة:' : 'Service:'} ${submitted.service}. ${isArabic ? 'التاريخ المفضل:' : 'Preferred date:'} ${submitted.date}. ${isArabic ? 'الوقت:' : 'Time:'} ${submitted.time}.`
    : ''

  function submit(event) {
    event.preventDefault()
    const phoneField = event.currentTarget.elements.namedItem('phone')
    phoneField.setCustomValidity(/^(?=.*\d)[0-9+()\s-]{7,20}$/.test(form.phone) ? '' : (isArabic ? 'أدخل رقم هاتف صحيحًا' : 'Enter a valid phone number'))
    if (!event.currentTarget.reportValidity()) return
    setSubmitted({ ...form, service: serviceLabel })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <>
    <PageIntro title={t('bookingTitle')} text={t('bookingSub')} />
    <section className="booking-section section-pad"><div className="booking-layout">
      <div className="booking-aside"><span className="eyebrow">{isArabic ? 'خطوتك الأولى' : 'YOUR FIRST STEP'}</span><h2>{isArabic ? 'أخبرنا كيف يمكننا مساعدتك.' : 'Tell us how we can help.'}</h2><p>{t('formNote')}</p><div className="booking-aside-photo"><img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=85" alt="Calm consultation space in a fictional clinic" loading="lazy" /><span>{t('demoBadge')}</span></div></div>
      <div className="booking-form-wrap">
        {submitted ? <div className="confirmation-card" aria-live="polite"><span className="confirmation-icon"><CheckCircle2 size={26} /></span><span className="eyebrow">{isArabic ? 'تم استلام الطلب' : 'REQUEST RECEIVED'}</span><h2>{confirmation}</h2><p>{t('confirmationText')}</p><a className="button button-dark" href={whatsappUrl(whatsappMessage)} target="_blank" rel="noreferrer">{t('whatsapp')} <ArrowUpRight size={16} /></a><button className="text-link request-again" onClick={() => setSubmitted(null)}>{t('requestAnother')}</button></div>
          : <form className="booking-form" onSubmit={submit}>
            <div className="form-heading"><span className="eyebrow">{isArabic ? 'طلب موعد' : 'APPOINTMENT REQUEST'}</span><h2>{isArabic ? 'بعض التفاصيل، من فضلك.' : 'A few details, please.'}</h2></div>
            <div className="form-grid">
              <label className="form-field">{t('name')}<input name="name" autoComplete="name" value={form.name} onChange={update} placeholder={isArabic ? 'الاسم الكامل' : 'Your full name'} required maxLength={100} /></label>
              <label className="form-field">{t('phone')}<input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update} placeholder="+1 (000) 000-0000" minLength={7} maxLength={20} required /></label>
              <label className="form-field">{t('service')}<select name="service" value={form.service} onChange={update} required><option value="">{t('chooseService')}</option><option value="nutrition">{t('nutritionOption')}</option><option value="therapy">{t('therapyOption')}</option><option value="either">{t('eitherOption')}</option></select></label>
              <label className="form-field">{t('date')}<input type="date" name="date" value={form.date} onChange={update} min={localDateString()} required /></label>
              <label className="form-field">{t('time')}<select name="time" value={form.time} onChange={update} required><option value="">{t('chooseTime')}</option><option value="morning">{t('morning')}</option><option value="afternoon">{t('afternoon')}</option><option value="evening">{t('evening')}</option></select></label>
              <label className="form-field form-field-wide">{t('message')}<textarea name="message" rows="4" value={form.message} onChange={update} placeholder={isArabic ? 'اكتب رسالتك هنا (اختياري)' : 'Share any helpful context (optional)'} maxLength={1000} /></label>
            </div>
            <button type="submit" className="button button-dark button-full">{t('sendRequest')} <ArrowUpRight size={16} /></button><p className="form-privacy">{t('formNote')}</p>
          </form>}
      </div>
    </div></section>
  </>
}
