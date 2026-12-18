import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, Clock3, CheckCircle2, Sparkles, ArrowRight, ExternalLink, Scissors, Hand, Smile, Eye, Heart, Flower2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { services, money } from '../data';
import ServiceCard from './ServiceCard';

const CATEGORY_INFO = {
  'Үс': { icon: Scissors, subtitle: 'Үсний засалт, өнгө болон хэв маягаа шинэчлээрэй.' },
  'Хумс': { icon: Hand, subtitle: 'Гарын хумсны арчилгаа, өнгөлгөө, гелэн үйлчилгээнээс сонгоорой.' },
  'Нүүр': { icon: Smile, subtitle: 'Нүүр будалт болон арьс арчилгаагаар өөртөө цаг гаргаарай.' },
  'Сормуус, хөмсөг': { icon: Eye, subtitle: 'Сормуус, хөмсөгний хэлбэр болон өнгийг тодотгоорой.' },
  'Бие арчилгаа': { icon: Heart, subtitle: 'Гар, хөлийн арьсанд зориулсан зөөлөн арчилгаанаас сонгоорой.' },
  'Спа': { icon: Flower2, subtitle: 'Тайван орчинд өөртөө амрах, арчлах цаг гаргаарай.' },
};
const CATEGORIES = ['Бүгд', ...Object.keys(CATEGORY_INFO)];

export default function ServiceExplorer() {
  const [category, setCategory] = useState('Бүгд');
  const [query, setQuery] = useState('');
  const [selectedService, setSelectedService] = useState(null);

  const filteredServices = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('mn');
    return services.filter((service) => {
      const matchesCategory = category === 'Бүгд' || service.category === category;
      const searchableText = `${service.name} ${service.desc} ${service.category} ${service.detail || ''}`.toLocaleLowerCase('mn');
      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [category, query]);

  const visibleCategories = category === 'Бүгд' ? CATEGORIES.slice(1) : [category];

  return (
    <>
      <div className="service-intro-strip">
        <div><Sparkles size={17}/><span><b>Өөртөө тохирох үйлчилгээгээ сонгоорой.</b><small>Үйлчилгээ бүрийн дэлгэрэнгүй мэдээлэл, хугацаа, үнийг танилцууллаа.</small></span></div>
        <span className="service-count">{filteredServices.length} үйлчилгээ</span>
      </div>
      <div className="service-explorer" aria-label="Үйлчилгээ хайх, шүүх">
        <label className="service-search">
          <Search size={17} aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Үйлчилгээ, тайлбар хайх..." aria-label="Үйлчилгээ хайх"/>
        </label>
        <div className="service-filters" role="group" aria-label="Үйлчилгээний ангилал">
          <SlidersHorizontal size={15} aria-hidden="true" />
          {CATEGORIES.map((item) => (
            <button className={category === item ? 'filter-chip active' : 'filter-chip'} key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
      </div>

      {filteredServices.length ? (
        <div className="service-category-sections">
          {visibleCategories.map((categoryName) => {
            const categoryServices = filteredServices.filter((service) => service.category === categoryName);
            if (!categoryServices.length) return null;
            const CategoryIcon = CATEGORY_INFO[categoryName].icon;
            return (
              <section className="service-category-section" key={categoryName} aria-labelledby={`category-${categoryName}`}>
                <div className="service-category-heading">
                  <div className="service-category-title">
                    <span className="service-category-icon"><CategoryIcon size={19}/></span>
                    <div><span className="service-section-eyebrow">ҮЙЛЧИЛГЭЭНИЙ АНГИЛАЛ</span><h2 id={`category-${categoryName}`}>{categoryName}</h2></div>
                  </div>
                  <p>{CATEGORY_INFO[categoryName].subtitle}</p>
                  <span className="service-category-total">{categoryServices.length} төрөл</span>
                </div>
                <div className="service-grid">
                  {categoryServices.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={index} onDetails={() => setSelectedService(service)}/>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <p className="service-empty" role="status">Таны хайлтад тохирох үйлчилгээ олдсонгүй. Өөр үгээр хайж үзнэ үү.</p>
      )}

      {selectedService && (
        <div className="service-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedService(null); }}>
          <section className="service-modal" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
            <button className="service-modal-close" type="button" onClick={() => setSelectedService(null)} aria-label="Хаах"><X size={19}/></button>
            <img src={selectedService.image} alt={`${selectedService.name} үйлчилгээ`} className="service-modal-image"/>
            <div className="service-modal-body">
              <span className="service-modal-kicker">{selectedService.category} · MAISON BEAUTY STUDIO</span>
              <h2 id="service-modal-title">{selectedService.name}</h2>
              <p className="service-modal-description">{selectedService.detail || selectedService.desc}</p>
              <div className="service-modal-stats"><span><Clock3 size={16}/> Ойролцоогоор {selectedService.duration} минут</span><b>{money(selectedService.price)}</b></div>
              <div className="service-modal-block"><h3>Үйлчилгээнд багтах зүйлс</h3><ul>{(selectedService.includes || []).map((item) => <li key={item}><CheckCircle2 size={15}/>{item}</li>)}</ul></div>
              {selectedService.care && <div className="service-care-note"><b>Дараах арчилгааны зөвлөмж</b><p>{selectedService.care}</p></div>}
              <div className="service-modal-source">Мэдээллийн эх сурвалж: <a href={selectedService.source.url} target="_blank" rel="noreferrer">{selectedService.source.label} <ExternalLink size={12}/></a></div>
              <NavLink className="btn primary service-modal-book" to="/booking" onClick={() => setSelectedService(null)}>Энэ үйлчилгээг захиалах <ArrowRight size={17}/></NavLink>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
