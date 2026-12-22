export function Spade({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 48 56" fill="currentColor" aria-hidden="true"><path d="M24 2C18 12 3 18 3 31c0 9 11 15 19 6-1 7-3 10-7 15h18c-4-5-6-8-7-15 8 9 19 3 19-6C45 18 30 12 24 2Z" /></svg>;
}
export function Brand({ small = false }: { small?: boolean }) {
  return <span className={`brand ${small ? 'brand-small' : ''}`} dir="ltr">MIX<Spade /></span>;
}
