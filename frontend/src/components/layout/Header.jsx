import { PanelLeftOpen } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
export default function Header({ dark, toggleTheme, desktopOpen, onOpen }) {
 return <header className="flex shrink-0 items-center justify-between px-4 py-4 sm:px-6"><button onClick={onOpen} aria-label="Open sidebar" className={`rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 ${desktopOpen ? 'md:invisible' : ''}`}><PanelLeftOpen size={22}/></button><ThemeToggle dark={dark} onToggle={toggleTheme}/></header>;
}
