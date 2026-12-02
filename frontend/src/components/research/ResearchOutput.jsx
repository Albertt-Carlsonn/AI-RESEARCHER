import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
export default function ResearchOutput({ report }) { return <article className="report min-w-0 text-[15px] leading-relaxed"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{a: ({node, ...props}) => <a {...props} target="_blank" rel="noopener noreferrer"/>}}>{report}</ReactMarkdown></article>; }
