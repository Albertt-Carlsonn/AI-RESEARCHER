import ResearchLoading from './ResearchLoading';
import ResearchError from './ResearchError';
import ResearchOutput from './ResearchOutput';
import DownloadPDF from './DownloadPDF';
import ResearchFollowUp from './ResearchFollowUp';
export default function ResearchConversation({ session, showFollowUp, dismissFollowUp, newResearch, editTopic }) { return <div className="mx-auto flex w-full max-w-[850px] flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8"><div className="flex justify-end"><div className="max-w-[90%] whitespace-pre-wrap break-words rounded-2xl rounded-br-sm bg-slate-100 px-5 py-4 text-[15px] dark:bg-slate-800">{session.topic}</div></div><div className="flex min-w-0 flex-col gap-5"><h2 className="text-sm font-bold tracking-wide">AI RESEARCHER</h2>{session.status === 'researching' ? <ResearchLoading/> : session.status === 'completed' ? <><ResearchOutput report={session.report}/><DownloadPDF key={session.id} pdfUrl={session.pdfUrl} topic={session.topic}/><ResearchFollowUp visible={showFollowUp} onNew={newResearch} onDismiss={dismissFollowUp}/></> : <ResearchError status={session.status} message={session.message} onEdit={editTopic} onNew={newResearch}/>}</div></div>; }
