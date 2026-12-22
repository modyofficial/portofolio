'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Globe2, Menu, X } from 'lucide-react';
import { Brand } from './brand';
import { Copy, useLanguage } from './language';
import { translations, type TranslationKey } from '@/content/translations';
import { profile } from '@/content/profile';

const links: { href: string; key: TranslationKey }[] = [{ href: '#home', key: 'home' }, { href: '#about', key: 'about' }, { href: '#projects', key: 'work' }, { href: '#stack', key: 'stack' }];
export function Navigation() {
  const { language, toggle } = useLanguage();
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => dialog.current?.close();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -55% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    const element = dialog.current;
    const onClose = () => { menuButton.current?.focus(); };
    element?.addEventListener('close', onClose);
    const media = matchMedia('(min-width: 801px)');
    const resize = () => { if (media.matches && element?.open) element.close(); };
    media.addEventListener('change', resize);
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); element?.removeEventListener('close', onClose); media.removeEventListener('change', resize); };
  }, []);
  return <>
    <a className="skip-link" href="#main"><Copy id="skip" /></a>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner shell">
        <a className="brand-link" href="#home" aria-label={language === 'ar' ? 'MIX — الرئيسية' : 'MIX — Home'}><Brand /></a>
        <nav className="desktop-nav" aria-label={language === 'ar' ? 'التنقّل الرئيسي' : 'Main navigation'}>{links.map(link => <a key={link.href} href={link.href} aria-current={active === link.href.slice(1) ? 'location' : undefined}><Copy id={link.key} /></a>)}</nav>
        <div className="nav-actions">
          <button className="language-toggle" onClick={toggle} aria-label={translations.changeLanguage[language]}><Globe2 size={15} /><span>{language === 'ar' ? 'EN' : 'عربي'}</span></button>
          <a className="nav-contact" href={profile.socials.whatsapp} target="_blank" rel="noopener noreferrer"><Copy id="contact" /><ArrowUpRight size={15} className="directional" /></a>
          <button ref={menuButton} className="icon-button mobile-menu-button" aria-label={translations.menu[language]} aria-haspopup="dialog" onClick={() => { dialog.current?.showModal(); }}><Menu size={22} /></button>
        </div>
      </div>
    </header>
    <dialog ref={dialog} className="mobile-menu" aria-label={language === 'ar' ? 'قائمة التنقّل' : 'Navigation menu'} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="mobile-menu-inner"><div className="menu-top"><Brand /><button className="icon-button" onClick={close} aria-label={translations.close[language]}><X /></button></div>
        <nav>{[...links, { href: '#contact', key: 'contact' as const }].map((link, i) => <a href={link.href} key={link.href} onClick={close}><span className="mono">0{i + 1}</span><Copy id={link.key} /><ArrowUpRight className="directional" /></a>)}</nav>
        <p className="muted"><Copy id="location" /></p>
      </div>
    </dialog>
  </>;
}
