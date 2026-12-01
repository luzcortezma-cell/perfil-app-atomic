import { ChevronRight } from 'lucide-react';
import './MenuItem.css';

export default function MenuItem({ icon, label, onClick }) {
  return (
    <div className="menu-item" onClick={onClick}>
      <span className="menu-item__icon">{icon}</span>
      <span className="menu-item__label">{label}</span>
      <ChevronRight size={16} />
    </div>
  );
}
