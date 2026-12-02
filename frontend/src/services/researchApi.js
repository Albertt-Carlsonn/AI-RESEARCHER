const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== 'false';
export async function requestResearch(topic) {
 if (DEMO_MODE) {
  await new Promise(resolve => setTimeout(resolve, 1200));
  if (/^(hello|hi|hey|how are you|asdfghjkl)[!?.\s]*$/i.test(topic)) return { status: 'invalid_topic' };
  if (/^demo no results$/i.test(topic)) return { status: 'no_results' };
  if (/^demo error$/i.test(topic)) throw new Error('Demo error');
  return { status: 'completed', report: `# ${topic}\n\n**Demo report — not actual research.**\n\n## Introduction\nThe research overview will appear here.\n\n## Key findings\n- Findings supported by sources.\n- Analysis and discussion.\n\n## Conclusion\nA summary of the research.\n\n## References\nSource links will be provided by the backend.`, pdf_url: '' };
 }
 const response = await fetch(`${API_URL.replace(/\/$/, '')}/research`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic }) });
 if (!response.ok) throw new Error(`Research request failed (${response.status})`);
 return response.json();
}
export async function downloadReport(pdfUrl, topic) {
 const url = new URL(pdfUrl, `${API_URL.replace(/\/$/, '')}/`);
 if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Invalid PDF URL');
 const response = await fetch(url);
 if (!response.ok) throw new Error('Download failed');
 const blob = await response.blob();
 if (await blob.slice(0, 5).text() !== '%PDF-') throw new Error('Invalid PDF file');
 const objectUrl = URL.createObjectURL(blob);
 const link = document.createElement('a');
 link.href = objectUrl;
 link.download = `${topic.replace(/[^a-z0-9 _-]/gi, '').trim().slice(0,80) || 'Research_Report'}.pdf`;
 document.body.appendChild(link); link.click(); link.remove();
 setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
