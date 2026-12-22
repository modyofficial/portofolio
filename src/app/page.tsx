import { Hero } from '@/components/hero';
import { Navigation } from '@/components/navigation';
import { About, Projects, Stack, Alexandria, Contact, Footer } from '@/components/sections';
import { Intro } from '@/components/intro';
import { Spade } from '@/components/brand';
import { profile } from '@/content/profile';
import { siteUrl, basePath } from '@/lib/utils';

export default function Page() {
  const structuredData = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, alternateName: 'MIX', ...(siteUrl ? { url: `${siteUrl}${basePath}/` } : {}), homeLocation: { '@type': 'Place', name: 'Alexandria, Egypt' }, sameAs: [profile.socials.github, profile.socials.instagram, profile.socials.facebook], knowsAbout: ['Android development', 'Web development', 'AI applications', 'Networking', 'Cybersecurity'] };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><Intro /><Navigation /><main id="main"><Hero /><div className="identity-strip" aria-hidden="true"><div dir="ltr"><span>ANDROID APPS</span><Spade /><span>WEB EXPERIENCES</span><Spade /><span>AI TOOLS</span><Spade /><span>NETWORKS & SECURITY</span><Spade /><span>BUILT DIFFERENT</span><Spade /></div></div><About /><Projects /><Stack /><Alexandria /><Contact /></main><Footer /></>;
}
