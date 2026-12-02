import { Sparkles, Lightbulb, Atom, Bot } from 'lucide-react';
export const TOPICS = [
 { icon: Sparkles, title: 'The future of autonomous AI agents' },
 { icon: Lightbulb, title: 'Advances in renewable energy' },
 { icon: Atom, title: 'How quantum computing works' },
 { icon: Bot, title: 'Emerging trends in robotics' },
];
export const ERRORS = {
 invalid_topic: { title: 'Please provide a research topic', message: 'Enter a specific topic or question you would like me to investigate.' },
 no_results: { title: 'Insufficient research information', message: 'I could not find enough reliable information. Try rephrasing your topic or making it broader.' },
 error: { title: 'Something went wrong', message: 'Unable to complete your research. Please try again later.' },
};
