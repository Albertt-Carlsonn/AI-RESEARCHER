import { Moon, Sun } from 'lucide-react';
import Button from './Button';
export default function ThemeToggle({ dark, onToggle }) { return <Button variant="secondary" className="!p-2.5" onClick={onToggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun size={20}/> : <Moon size={20}/>}</Button>; }
