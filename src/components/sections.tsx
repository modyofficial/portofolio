'use client';

import Image from 'next/image';
import { ArrowUp, ArrowUpRight, Braces, Cpu, Facebook, Github, Globe2, Instagram, MapPin, MessageCircle, Network, Smartphone, Terminal } from 'lucide-react';
import { profile } from '@/content/profile';
import { photos } from '@/content/photos';
import { asset } from '@/lib/utils';
import { Copy, useLanguage } from './language';
import { Brand, Spade } from './brand';
import { Reveal } from './reveal';
import { ProjectGallery } from './project-gallery';

export function About() {
  const { language } = useLanguage();
  return <section id="about" className="section about-section shell" aria-labelledby="about-title"><Reveal><p className="eyebrow"><Copy id="aboutEyebrow" /></p></Reveal><div className="about-grid"><Reveal className="about-photos"><div className="portrait-frame"><Image src={asset(photos.portrait.src)} alt={photos.portrait.alt[language]} width={1050} height={1400} sizes="(max-width: 600px) 75vw, 380px" style={{ objectPosition: photos.portrait.position }} /><span className="portrait-stamp"><Spade /></span><p className="portrait-caption"><Copy id="aboutCaption" /></p></div><div className="daylight-frame"><Image src={asset(photos.daylight.src)} alt={photos.daylight.alt[language]} width={1050} height={1400} sizes="180px" style={{ objectPosition: photos.daylight.position }} /><span className="mono" dir="ltr">THE OTHER SIDE / MIX</span></div><span className="about-handwritten" dir="ltr">Always curious.</span></Reveal><Reveal className="about-copy"><h2 id="about-title"><Copy id="aboutHeading" /><br /><Copy id="aboutAccent" className="muted-heading" /></h2><p><Copy id="aboutBody" /></p><p className="muted"><Copy id="aboutBody2" /></p><div className="capability-grid">{[{ Icon: Smartphone, id: 'capability1' }, { Icon: Braces, id: 'capability2' }, { Icon: Network, id: 'capability3' }, { Icon: Globe2, id: 'capability4' }].map(({ Icon, id }) => <div className="capability" key={id}><Icon size={18} strokeWidth={1.5} /><Copy id={id as 'capability1'} /></div>)}</div></Reveal></div></section>;
}

export function Projects() {
  return <section id="projects" className="section projects-section shell" aria-labelledby="projects-title"><Reveal><p className="eyebrow"><Copy id="projectsEyebrow" /></p><div className="section-heading-row"><h2 id="projects-title"><Copy id="projectsTitle" /></h2><p className="section-intro"><Copy id="projectsIntro" /></p></div></Reveal><ProjectGallery /></section>;
}

const tools = [
  { label: 'Android', Icon: Smartphone, note: 'MOBILE' },
  { label: 'Python', Icon: Braces, note: 'DEVELOPMENT' },
  { label: 'Linux / Kali', Icon: Terminal, note: 'SYSTEMS' },
  { label: 'Git / GitHub', Icon: Github, note: 'VERSION CONTROL' },
  { label: 'SQLite', Icon: Cpu, note: 'DATA' },
  { label: 'Networking', Icon: Network, note: 'INFRASTRUCTURE' },
  { label: 'AI Integration', Icon: Cpu, note: 'APPLICATIONS' },
  { label: 'Web Development', Icon: Globe2, note: 'EXPERIENCES' },
];
export function Stack() {
  return <section id="stack" className="section stack-section shell" aria-labelledby="stack-title"><div className="stack-layout"><Reveal><p className="eyebrow"><Copy id="toolsEyebrow" /></p><h2 id="stack-title"><Copy id="toolsTitle" /><br /><Copy id="toolsAccent" className="muted-heading" /></h2><p className="stack-intro muted"><Copy id="toolsIntro" /></p><div className="stack-spade" aria-hidden="true"><Spade /><span className="mono">BUILT TO EXPLORE.</span></div></Reveal><Reveal><p className="tools-label"><Copy id="practice" /></p><div className="tools-grid">{tools.map(({ label, Icon, note }) => <div className="tool" key={label} dir="ltr"><Icon size={22} strokeWidth={1.4} /><span>{label}<small>{note}</small></span></div>)}</div><div className="built-with"><p><Copy id="builtWith" /></p><div className="built-with-tags" dir="ltr">{['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion', 'Three.js'].map(tool => <span key={tool}>{tool}</span>)}</div></div></Reveal></div></section>;
}

export function Alexandria() {
  const { language } = useLanguage();
  return <section className="alexandria-section" aria-labelledby="alexandria-title"><Image src={asset(photos.alexandria.src)} alt={photos.alexandria.alt[language]} fill sizes="100vw" style={{ objectPosition: photos.alexandria.position }} /><div className="sea-overlay" /><div className="sea-content shell"><Reveal><p className="eyebrow"><MapPin size={13} /><span dir="ltr">ALEXANDRIA, EG</span></p><h2 id="alexandria-title"><Copy id="seaCaption" /><br /><Copy id="seaAccent" /></h2><p><Copy id="seaSmall" /></p></Reveal><span className="sea-index mono" dir="ltr">31°12′ N / 29°55′ E<br />MEDITERRANEAN STATE OF MIND.</span></div></section>;
}

const socialLinks = [{ name: 'GitHub', handle: 'modyofficial', Icon: Github, url: profile.socials.github }, { name: 'Instagram', handle: '@mixx___official', Icon: Instagram, url: profile.socials.instagram }, { name: 'Facebook', handle: 'MIX', Icon: Facebook, url: profile.socials.facebook }];
export function Contact() {
  return <section id="contact" className="section contact-section shell" aria-labelledby="contact-title"><Reveal><p className="eyebrow"><Copy id="contactEyebrow" /></p><div className="contact-layout"><div><h2 id="contact-title"><Copy id="contactLine1" /><br /><Copy id="contactLine2" className="contact-accent" /></h2><p className="contact-intro muted"><Copy id="contactIntro" /></p><a className="button button-primary whatsapp-button" href={profile.socials.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /><Copy id="whatsapp" /><ArrowUpRight size={18} className="directional" /></a></div><div className="contact-aside"><div className="contact-direct"><p className="eyebrow"><Copy id="numberLabel" /></p><a href={profile.socials.whatsapp} target="_blank" rel="noopener noreferrer" dir="ltr">{profile.whatsappNumber}<ArrowUpRight size={19} /></a><p><MapPin size={14} /><Copy id="location" /></p></div><div className="social-list">{socialLinks.map(({ name, handle, Icon, url }) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" dir="ltr"><Icon size={18} strokeWidth={1.5} /><span>{name}<small>{handle}</small></span><ArrowUpRight size={18} /></a>)}</div></div></div></Reveal></section>;
}

export function Footer() {
  return <footer className="site-footer shell"><div className="footer-main"><a href="#home" aria-label="MIX"><Brand small /></a><p><Copy id="footer" /></p><a href="#home" className="back-top"><Copy id="backTop" /><ArrowUp size={15} /></a></div><div className="footer-meta"><span dir="ltr">© {new Date().getFullYear()} MOHAMED HASAN BEKHIT</span><span dir="ltr">THINK BEYOND. BUILD DIFFERENT.</span></div></footer>;
}
