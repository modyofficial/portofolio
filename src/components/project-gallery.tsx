'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowUpRight, AudioLines, Check, ChevronRight, Code2, Download, Layers3, ScanFace, ShieldCheck, Sparkles, Terminal, X, Zap } from 'lucide-react';
import { projects, type Project, type ProjectCategory } from '@/content/projects';
import { translations, type TranslationKey } from '@/content/translations';
import { Copy, LocalText, useLanguage } from './language';
import { Reveal } from './reveal';

const filters: { key: 'all' | ProjectCategory; label: TranslationKey }[] = [{ key: 'all', label: 'all' }, { key: 'released', label: 'released' }, { key: 'lab', label: 'lab' }, { key: 'concept', label: 'concepts' }];
const icons = { cyber: ShieldCheck, move: Zap, sora: ScanFace, obsidian: Terminal, clone: Layers3 };

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--rx', `${-(event.clientY - rect.top - rect.height / 2) / rect.height * 3}deg`);
  event.currentTarget.style.setProperty('--ry', `${(event.clientX - rect.left - rect.width / 2) / rect.width * 3}deg`);
}
function untilt(event: PointerEvent<HTMLElement>) { event.currentTarget.style.setProperty('--rx', '0deg'); event.currentTarget.style.setProperty('--ry', '0deg'); }

function ProjectArt({ id }: { id: string }) {
  if (id === 'ogra') return <div className="project-art ogra-art" aria-hidden="true"><div className="art-grid" /><span className="art-index mono">MIX / 01</span><div className="ogra-word"><Copy id="ograVisual" /><span><Copy id="ograSmall" /></span></div><div className="fare-ticket"><div className="ticket-top"><span>MIX OGRA</span><span>EGP</span></div><div className="ticket-equation" dir="ltr"><span>5.50</span><span>×</span><span>12</span><span>=</span></div><div className="ticket-total" dir="ltr">66<span>.00</span><small>EGP</small></div><div className="ticket-bottom"><Copy id="expected" /><Check size={15} /></div><div className="ticket-perforation" /></div><span className="art-tag mono"><Copy id="sample" /></span></div>;
  return <div className="project-art dj-art" aria-hidden="true"><div className="art-grid" /><span className="art-index mono">MIX / 02</span><div className="vinyl"><div className="vinyl-label"><AudioLines size={24} /><b>MIX DJ</b><small>STUDIO</small><i /></div></div><div className="dj-caption"><Copy id="djVisual" /><small>SLOWED + REVERB</small></div><div className="waveform">{Array.from({ length: 39 }, (_, i) => <span key={i} style={{ height: `${12 + ((i * 17 + 7) % 41)}px` }} />)}</div></div>;
}

export function ProjectGallery() {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const visible = projects.filter(p => filter === 'all' || p.category === filter);
  useEffect(() => {
    const element = dialog.current;
    const closed = () => { trigger.current?.focus(); };
    element?.addEventListener('close', closed);
    return () => { element?.removeEventListener('close', closed); };
  }, []);
  const open = (project: Project, button: HTMLElement) => {
    trigger.current = button;
    setSelected(project);
    dialog.current?.showModal();
  };
  return <>
    <div className="project-filters" role="group" aria-label={language === 'ar' ? 'تصفية المشاريع' : 'Filter projects'}>{filters.map(item => <button key={item.key} aria-pressed={filter === item.key} onClick={() => setFilter(item.key)}><Copy id={item.label} />{item.key === 'all' && <span className="filter-count">07</span>}</button>)}</div>
    <div className="projects-grid" aria-live="polite">
      {visible.map(project => project.category === 'released' ? <Reveal key={project.id} className="featured-wrapper"><article className={`project-card featured-card ${project.id}-card`} onPointerMove={tilt} onPointerLeave={untilt}>
        <ProjectArt id={project.id} /><p className="art-disclaimer"><Copy id="visualNote" /></p>
        <div className="project-body"><div className="project-meta"><span className={`status ${project.id === 'dj' ? 'status-beta' : 'status-released'}`}><i /><LocalText value={project.status} /></span><span className="mono project-number">/{project.number}</span></div>
          <h3 dir="ltr">{project.name}</h3><p className="project-hook"><LocalText value={project.description} /></p><p className="project-description"><LocalText value={project.detail} /></p>
          <div className="tags" dir="ltr">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="project-actions"><a className="download-link" href={project.download} target="_blank" rel="noopener noreferrer" aria-label={`${translations[project.id === 'dj' ? 'downloadBeta' : 'download'][language]} — ${project.name} — MediaFire`}><Download size={16} /><Copy id={project.id === 'dj' ? 'downloadBeta' : 'download'} /><ArrowUpRight size={16} className="directional" /></a><button className="icon-button detail-button" aria-label={`${translations.details[language]} — ${project.name}`} onClick={e => open(project, e.currentTarget)}><ChevronRight size={20} className="directional" /></button></div>
          <p className="download-note"><Copy id="mediafire" /></p>
        </div>
      </article></Reveal> : <Reveal key={project.id} className={project.id === 'cyber' ? 'lab-wrapper' : 'concept-wrapper'}><article className={`project-card compact-card ${project.id === 'cyber' ? 'lab-card' : ''}`} onPointerMove={tilt} onPointerLeave={untilt}>
        {project.id === 'cyber' && <div className="network-art" aria-hidden="true"><span /><span /><span /><span /><span /><ShieldCheck size={65} strokeWidth={0.7} /></div>}
        <div className="compact-top"><span className="project-symbol">{(() => { const Icon = icons[project.id as keyof typeof icons] || Code2; return <Icon size={23} strokeWidth={1.4} />; })()}</span><span className={`status ${project.id === 'cyber' ? 'status-lab' : 'status-concept'}`}><i /><LocalText value={project.status} /></span></div>
        <p className="project-type"><LocalText value={project.type} /></p><h3 dir="ltr">{project.name}</h3><p className="compact-description"><LocalText value={project.detail} /></p><div className="compact-bottom"><div className="tags" dir="ltr">{project.tags.slice(0, 2).map(tag => <span key={tag}>{tag}</span>)}</div><button className="icon-button" aria-label={`${translations.details[language]} — ${project.name}`} onClick={e => open(project, e.currentTarget)}><ArrowUpRight size={19} className="directional" /></button></div>
      </article></Reveal>)}
    </div>
    {filter !== 'released' && <p className="concept-footnote"><Sparkles size={14} /><Copy id="conceptNote" /></p>}
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      {selected && <div className="dialog-content"><button autoFocus className="icon-button dialog-close" aria-label={translations.close[language]} onClick={() => dialog.current?.close()}><X size={22} /></button><span className="eyebrow mono">PROJECT / {selected.number}</span><p className="dialog-status"><LocalText value={selected.status} /></p><h2 id="project-dialog-title" dir="ltr">{selected.name}</h2><p className="dialog-hook"><LocalText value={selected.description} /></p><p className="muted"><LocalText value={selected.detail} /></p><h3 className="dialog-subhead"><Copy id="features" /></h3><ul className="feature-list">{selected.features.map((feature, i) => <li key={i}><Check size={16} /><LocalText value={feature} /></li>)}</ul>{selected.package && <div className="package-box"><Copy id="package" /><code dir="ltr">{selected.package}</code></div>}{selected.download ? <><a className="button button-primary" href={selected.download} target="_blank" rel="noopener noreferrer"><Download size={17} /><Copy id={selected.id === 'dj' ? 'downloadBeta' : 'download'} /><ArrowUpRight size={17} className="directional" /></a><p className="download-note"><Copy id="mediafire" /></p></> : selected.category === 'concept' && <p className="concept-alert"><Copy id="previewOnly" /></p>}</div>}
    </dialog>
  </>;
}
