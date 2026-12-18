import { ArrowRight, Clock3, Info } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function ServiceCard({ service, index, onDetails }) {
  return (
    <article className="service-card" style={{ '--delay': `${index * 70}ms` }}>
      <div className="service-photo-wrap">
        <img className="service-photo" src={service.image} alt={`${service.name} үйлчилгээ`} loading="lazy" />
        <span className="service-category-tag">{service.category}</span>
      </div>
      <div className="service-card-content">
        <div className="service-top">
          <span className="service-icon">{service.icon}</span>
          <span className="service-duration"><Clock3 size={13}/> {service.duration} мин</span>
        </div>
        <h3>{service.name}</h3>
        <p>{service.desc}</p>
        <div className="service-card-actions">
          <button type="button" className="service-detail-btn" onClick={onDetails}>Дэлгэрэнгүй <Info size={14}/></button>
          <strong>{new Intl.NumberFormat('mn-MN').format(service.price)}₮</strong>
        </div>
        <NavLink className="service-book-link" to="/booking">Цаг захиалах <ArrowRight size={15}/></NavLink>
      </div>
    </article>
  );
}
