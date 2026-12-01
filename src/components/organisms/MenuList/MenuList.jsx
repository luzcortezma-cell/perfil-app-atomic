import { Languages, MessageCircle, Star, ArrowUpCircle } from 'lucide-react';
import MenuItem from '../../molecules/MenuItem/MenuItem';
import './MenuList.css';

export default function MenuList() {
  return (
    <div className="menu-list">
      <MenuItem icon={<Languages size={18} />} label="Language" />
      <MenuItem icon={<MessageCircle size={18} />} label="Feedback" />
      <MenuItem icon={<Star size={18} />} label="Rate us" />
      <MenuItem icon={<ArrowUpCircle size={18} />} label="New Version" />
    </div>
  );
}
