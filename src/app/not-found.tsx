import { Brand } from '@/components/brand';
import { asset } from '@/lib/utils';
export default function NotFound() {
  return <main className="not-found" dir="ltr"><Brand /><span className="eyebrow">404 / OFF THE MAP</span><h1>Nothing here. Yet.</h1><p>الصفحة دي مش موجودة. نرجع للبداية؟</p><a className="button button-primary" href={asset('/')}>Back home / الرئيسية ↗</a></main>;
}
