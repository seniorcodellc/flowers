import { useState } from 'react';
import ArrowIcon from '../common/ArrowIcon';
import { businessContact } from '../../data/siteData';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

const fieldTypes = ['text', 'tel', 'email'];
const fieldNames = ['name', 'phone', 'email'];

function WhatsAppIcon() {
  return <svg className="aes-whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.1 11.1 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2l-.5-.4Z" /></svg>;
}

function AesQuoteForm({ showIntro }) {
  const [sent, setSent] = useState(false);
  const language = useContentLanguage();
  const copy = translations[language].home.quote;

  const form = sent
    ? <div className="aes-form-success" role="status">{copy.success}</div>
    : <form className="aes-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
      <div className="aes-form-row">
        {copy.fields.map((field, index) => <label className={`aes-field${index === 2 ? ' aes-field--wide' : ''}`} key={field.label}>
          <span className="aes-field-label">{field.label.replace('*', '')}{field.label.includes('*') && <b aria-hidden="true">*</b>}</span>
          <input
            type={fieldTypes[index]}
            name={fieldNames[index]}
            required={index < 2}
            placeholder={field.placeholder}
            dir={index > 0 ? 'ltr' : undefined}
            autoComplete={['name', 'tel', 'email'][index]}
          />
        </label>)}
      </div>
      <fieldset className="aes-chips">
        <legend className="aes-field-label">{copy.categoriesLabel.replace('*', '')}<b aria-hidden="true">*</b></legend>
        <div>
          {copy.categories.map((category, index) => <label key={category}>
            <input type="radio" name="interest" value={index} required={index === 0} />
            <span>{category}</span>
          </label>)}
        </div>
      </fieldset>
      <div className="aes-form-actions">
        <button className="aes-btn aes-btn--solid" type="submit">{copy.submit}<ArrowIcon /></button>
        <a className="aes-btn aes-btn--whatsapp" href={businessContact.whatsapp} target="_blank" rel="noreferrer">
          <WhatsAppIcon />{copy.whatsappLink}
        </a>
      </div>
    </form>;

  if (!showIntro) return form;

  return <section className="aes-section aes-enquire" id="quote">
    <div className="aes-container aes-enquire-grid">
      <div className="aes-enquire-intro">
        <h2 className="aes-h2">{copy.titleFirst}<br /><span>{copy.titleSecond}</span></h2>
        <p className="aes-body">{copy.description}</p>
        <p className="aes-enquire-call">{copy.orCall} <a href={`tel:${businessContact.phoneLink}`}><bdi dir="ltr">{businessContact.phone}</bdi></a></p>
      </div>
      {form}
    </div>
  </section>;
}

export default function QuoteForm({ variant = 'default', showIntro = true }) {
  if (variant === 'aes') return <AesQuoteForm showIntro={showIntro} />;
  return <DefaultQuoteForm />;
}

function DefaultQuoteForm() {
  const [sent, setSent] = useState(false);
  const language = useContentLanguage();
  const copy = translations[language].home.quote;
  return <section className="quote-section" id="quote">
    <div className="container">
      <form className="quote-form quote-layout" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
        <div className="quote-intro" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <h2>{copy.titleFirst}<br /><span>{copy.titleSecond}</span></h2>
          <p className="quote-lead">{copy.description}</p>
          {!sent && <div className="quote-actions">
            <button className="btn-elithad btn-green" type="submit">{copy.submit}<ArrowIcon /></button>
            <span className="form-note">{copy.whatsapp} <a href={businessContact.whatsapp}>{copy.whatsappLink} ↗</a></span>
          </div>}
        </div>
        {sent ? <div className="success-message" role="status">{copy.success}</div> : <div className="quote-fields">
          <div className="row g-3">
            {copy.fields.map((field, index) => <div className="col-md-4" key={field.label}>
              <label>{field.label}
                <input
                  type={index === 1 ? 'tel' : index === 2 ? 'email' : 'text'}
                  name={['name', 'phone', 'email'][index]}
                  required={index < 2}
                  placeholder={field.placeholder}
                />
              </label>
            </div>)}
            <fieldset className="quote-categories col-12">
              <legend>{copy.categoriesLabel}</legend>
              <div className="quote-category-options">
                {copy.categories.map((category, index) => <label className="quote-category" key={category}>
                  <input type="radio" name="interest" value={index} required={index === 0} />
                  <span>{category}</span>
                </label>)}
              </div>
            </fieldset>
          </div>
        </div>}
      </form>
    </div>
  </section>;
}
