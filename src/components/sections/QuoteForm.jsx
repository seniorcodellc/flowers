import { useState } from 'react';
import ArrowIcon from '../common/ArrowIcon';
import { businessContact } from '../../data/siteData';
import { useContentLanguage } from '../../data/LanguageContext';
import { translations } from '../../data/translations';

export default function QuoteForm() {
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
