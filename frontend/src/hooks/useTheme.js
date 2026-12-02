import { useEffect, useState } from 'react';
export default function useTheme() {
 const [dark, setDark] = useState(() => localStorage.getItem('research-theme') === 'dark');
 useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('research-theme', dark ? 'dark' : 'light'); }, [dark]);
 return { dark, toggleTheme: () => setDark(value => !value) };
}
