'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, MapPin } from 'lucide-react';
import { Copy, useLanguage } from './language';
import { Spade } from './brand';
import { photos } from '@/content/photos';
import { profile } from '@/content/profile';
import { asset } from '@/lib/utils';

const Scene = dynamic(() => import('./spade-scene'), { ssr: false, loading: () => <div className="spade-scene"><div className="spade-fallback"><Spade /></div></div> });

export function Hero() {
  const { language } = useLanguage();
  return <section className="hero shell" id="home" aria-labelledby="hero-title">
    <div className="hero-topline"><span className="availability"><span className="status-dot" /><Copy id="independent" /></span><span className="hero-location"><MapPin size={13} /><Copy id="location" /></span></div>
    <div className="hero-grid">
      <div className="hero-content"><p className="eyebrow hero-eyebrow" dir="ltr"><span className="tiny-line" /> MOHAMED HASAN BEKHIT</p><h1 id="hero-title"><Copy id="heroLine1" /><br /><Copy id="heroLine2" className="hero-accent" /></h1><p className="hero-description"><Copy id="heroIntro" /></p><div className="hero-ctas"><a href="#projects" className="button button-primary"><Copy id="explore" /><ArrowDownRight size={18} className="directional" /></a><a href={profile.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="button button-quiet"><Copy id="contact" /><ArrowUpRight size={18} className="directional" /></a></div><a className="github-link" href={profile.socials.github} target="_blank" rel="noopener noreferrer"><Github size={16} /><Copy id="github" /><ArrowUpRight size={13} className="directional" /></a>
        <div className="hero-specialties" dir="ltr"><span>ANDROID</span><i /><span>WEB & AI</span><i /><span>CYBER LAB</span></div>
      </div>
      <div className="hero-visual"><div className="hero-photo-frame"><Image src={asset(photos.workspace.src)} alt={photos.workspace.alt[language]} width={1050} height={1400} priority sizes="(max-width: 600px) 92vw, (max-width: 1000px) 45vw, 520px" style={{ objectPosition: photos.workspace.position }} /><div className="photo-shade" /><span className="photo-coordinate mono" dir="ltr">31.2001° N · 29.9187° E</span><div className="photo-bottom"><span className="photo-brand" dir="ltr">MIX<span>♠</span></span><span className="photo-caption"><Copy id="workspace" /></span></div><span className="photo-corner corner-tl" /><span className="photo-corner corner-br" /></div><div className="hero-scene"><Scene /></div><div className="hero-floating-label"><span className="status-dot" /><span><Copy id="building" /></span></div><span className="hero-vertical mono" dir="ltr">DEVELOPER / MAKER / EXPLORER</span></div>
    </div>
    <div className="hero-bottom"><a href="#about" className="scroll-link"><span className="scroll-circle"><ArrowDown size={15} /></span><Copy id="scroll" /></a><span className="hero-bottom-note mono" dir="ltr">PERSONAL PORTFOLIO — VOL. 01 <span>© {new Date().getFullYear()}</span></span></div>
  </section>;
}
