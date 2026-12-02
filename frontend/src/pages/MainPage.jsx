import { useEffect, useRef, useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import ResearchInput from '../components/research/ResearchInput';
import ResearchConversation from '../components/research/ResearchConversation';
import useResearch from '../hooks/useResearch';
import useTheme from '../hooks/useTheme';
export default function MainPage() {
 const [desktopOpen,setDesktopOpen] = useState(true);
 const [mobileOpen,setMobileOpen] = useState(false);
 const research = useResearch();
 const theme = useTheme();
 const content = useRef(null);
 useEffect(() => { content.current?.scrollTo({top:0}); }, [research.session.topic, research.session.status]);
 useEffect(() => { function escape(event) { if (event.key === 'Escape') setMobileOpen(false); } window.addEventListener('keydown',escape); return () => window.removeEventListener('keydown',escape); }, []);
 function openSidebar() { if (window.matchMedia('(min-width: 768px)').matches) setDesktopOpen(true); else setMobileOpen(true); }
 function closeSidebar() { if (window.matchMedia('(min-width: 768px)').matches) setDesktopOpen(false); setMobileOpen(false); }
 return <main className="flex h-dvh overflow-hidden bg-white text-[#111827] transition-colors dark:bg-[#0B1020] dark:text-slate-100"><Sidebar desktopOpen={desktopOpen} mobileOpen={mobileOpen} onClose={closeSidebar} history={research.history} busy={research.session.status === 'researching'} onNew={() => { research.newResearch(); setMobileOpen(false); }} onSelect={item => { research.openResearch(item); setMobileOpen(false); }}/><section className="flex min-w-0 flex-1 flex-col"><Header {...theme} desktopOpen={desktopOpen} onOpen={openSidebar}/><div ref={content} className="min-h-0 flex-1 overflow-y-auto">{research.session.status === 'idle' ? <ResearchInput topic={research.topic} setTopic={research.setTopic} onSubmit={research.startResearch}/> : <ResearchConversation {...research}/>}</div></section></main>;
}
