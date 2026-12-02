import { LoaderCircle } from 'lucide-react';
export default function ResearchLoading() { return <div role="status" className="flex items-center gap-3 py-4 text-sm text-slate-500 dark:text-slate-400"><LoaderCircle size={21} className="animate-spin text-accent"/>Researching your topic...</div>; }
