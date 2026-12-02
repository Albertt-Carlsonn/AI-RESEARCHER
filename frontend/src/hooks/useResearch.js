import { useRef, useState } from 'react';
import { requestResearch } from '../services/researchApi';
import { ERRORS } from '../constants/research';
export default function useResearch() {
 const [topic, setTopic] = useState('');
 const [session, setSession] = useState({ status: 'idle' });
 const [history, setHistory] = useState([]);
 const [showFollowUp, setShowFollowUp] = useState(true);
 const busy = useRef(false);
 function reset(value = '') { if (busy.current) return; setTopic(value); setSession({ status: 'idle' }); setShowFollowUp(true); }
 function openResearch(item) { if (busy.current) return; setSession({ ...item, status: 'completed' }); setShowFollowUp(true); }
 async function startResearch(event) {
  event.preventDefault(); const submitted = topic.trim(); if (!submitted || busy.current) return;
  busy.current = true; setSession({ status: 'researching', topic: submitted }); setShowFollowUp(true);
  try {
   const data = await requestResearch(submitted);
   if (Object.hasOwn(ERRORS, data.status)) { setSession({ status: data.status, topic: submitted, message: typeof data.message === 'string' ? data.message : ERRORS[data.status].message }); return; }
   if (data.status !== 'completed' || typeof data.report !== 'string' || !data.report.trim()) throw new Error('Invalid research response');
   const item = { id: crypto.randomUUID(), topic: submitted, report: data.report, pdfUrl: typeof data.pdf_url === 'string' ? data.pdf_url : '' };
   setHistory(previous => [item, ...previous]); setSession({ ...item, status: 'completed' });
  } catch (error) { console.error(error); setSession({ status: 'error', topic: submitted, message: ERRORS.error.message }); }
  finally { busy.current = false; }
 }
 return { topic, setTopic, session, history, showFollowUp, dismissFollowUp: () => setShowFollowUp(false), startResearch, openResearch, newResearch: () => reset(), editTopic: () => reset(session.topic) };
}
