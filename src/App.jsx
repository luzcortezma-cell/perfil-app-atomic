import MenuItem from './components/molecules/MenuItem/MenuItem';
import { Languages } from 'lucide-react';

export default function App() {
  return <MenuItem icon={<Languages size={18} />} label="Language" />;
}
