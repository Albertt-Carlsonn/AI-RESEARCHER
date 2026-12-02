export default function Button({ variant = 'primary', className = '', children, type = 'button', ...props }) {
 const styles = variant === 'primary' ? 'bg-accent text-white hover:bg-indigo-700' : 'border border-slate-200 dark:border-[#293247] hover:bg-slate-100 dark:hover:bg-slate-800';
 return <button type={type} className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${styles} ${className}`} {...props}>{children}</button>;
}
