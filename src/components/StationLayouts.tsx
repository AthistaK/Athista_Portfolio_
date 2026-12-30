import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Minus, MoveRight } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  OWNER,
  PROJECTS,
  SKILL_GROUPS,
  STATIONS,
  type ProjectItem,
  type SkillGroup,
  type StationId,
  type StationMeta,
} from '../data/portfolioData';
import { Editorial3DCard } from './Editorial3DCard';

export interface StationLayoutsProps {
  station: StationMeta;
  phase: 'visible' | 'exiting';
  reducedMotion: boolean;
  onExploreStation: (id: StationId) => void;
  onSelectStation: (station: StationMeta) => void;
  onSelectSkill: (skill: SkillGroup) => void;
  onSelectProject: (project: ProjectItem) => void;
}

type JourneyFilter = 'all' | 'academics' | 'hackathons' | 'certifications';

/**
 * Exact Alternating Left / Right Station System (leaving central 55-65% wide open for the train!):
 * - Station 01 (Arrival):    LEFT  (Hero in App.tsx)
 * - Station 02 (About):      RIGHT
 * - Station 03 (Technology): LEFT
 * - Station 04 (Projects):   RIGHT
 * - Station 05 (Experience): LEFT
 * - Station 06 (My Journey): RIGHT
 * - Station 07 (Contact):    LEFT  (Contact card in App.tsx)
 */
export const StationLayouts: React.FC<StationLayoutsProps> = ({
  station,
  phase,
  reducedMotion,
  onExploreStation,
  onSelectStation,
  onSelectSkill,
  onSelectProject,
}) => {
  const [expandedAbout, setExpandedAbout] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILL_GROUPS[0].id);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState<number>(0);
  const [selectedExpId, setSelectedExpId] = useState<string>(EXPERIENCES[0].id);
  const [journeyFilter, setJourneyFilter] = useState<JourneyFilter>('all');

  useEffect(() => {
    setExpandedAbout(false);
  }, [station.id]);

  const NavRow = ({
    exploreLabel,
    onExplore,
  }: {
    exploreLabel: string;
    onExplore: () => void;
  }) => (
    <div className="chapter-actions">
      <button type="button" className="explore-more-link" onClick={onExplore}>
        <span>{exploreLabel}</span>
        <span className="explore-arrow">
          {exploreLabel === 'Show Less' ? (
            <Minus size={16} />
          ) : (
            <MoveRight size={18} strokeWidth={1.6} />
          )}
        </span>
      </button>
      <div className="chapter-nav-pair">
        {station.index > 0 && (
          <button
            type="button"
            className="btn-ghost-cinematic btn-sm"
            onClick={() => onSelectStation(STATIONS[station.index - 1])}
            aria-label="Go to previous station"
          >
            <ChevronLeft size={15} />
            <span>Prev</span>
          </button>
        )}
        {station.index < STATIONS.length - 1 && (
          <button
            type="button"
            className="btn-ghost-cinematic btn-sm"
            onClick={() => onSelectStation(STATIONS[station.index + 1])}
            aria-label="Go to next station"
          >
            <span>Next</span>
            <ChevronRight size={15} />
          </button>
        )}
      </div>
    </div>
  );

  /* ---------------- STATION 02 — ABOUT (RIGHT) ---------------- */
  if (station.id === 'about') {
    return (
      <Editorial3DCard
        key="about"
        side="right"
        phase={phase}
        expanded={expandedAbout}
        reducedMotion={reducedMotion}
      >
        <div className="sp-header stagger-1">
          <span className="sp-code">{station.code} · {station.zone}</span>
          <span className="sp-km">{station.kmMark}</span>
        </div>

        <div className="about-compact-grid stagger-2">
          <div className="about-portrait-bezel parallax-pop">
            <div className="about-portrait-inner">
              {OWNER.portraitUrl && <img src={OWNER.portraitUrl} alt={OWNER.name} />}
            </div>
          </div>
          <div>
            <h2 className="sp-title" style={{ fontSize: '2.25rem' }}>{OWNER.name}</h2>
            <p className="sp-subtitle" style={{ fontSize: '1.08rem' }}>{OWNER.degree}</p>
            <p className="sp-college">{OWNER.college}</p>
          </div>
        </div>

        <p className="sp-body stagger-2">{OWNER.bio}</p>

        <div className="about-metrics-row stagger-3">
          {OWNER.academics.map((a) => (
            <div key={a.label} className="stat-card">
              <div className="stat-card-label">{a.label}</div>
              <div className="stat-card-value">{a.value}</div>
              <div className="stat-card-note">{a.note}</div>
            </div>
          ))}
        </div>

        <div className={`editorial-expand ${expandedAbout ? 'is-open' : ''}`} aria-hidden={!expandedAbout}>
          <div className="editorial-expand-inner">
            <div style={{ paddingTop: 10, borderTop: '1px dashed rgba(201,120,87,0.34)' }}>
              <div className="editorial-section-kicker">Areas of Focus</div>
              <div className="chip-row">
                {OWNER.interests.map((item) => (
                  <span key={item} className="tech-chip">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="stagger-4">
          <NavRow
            exploreLabel={expandedAbout ? 'Show Less' : 'Explore More'}
            onExplore={() => setExpandedAbout((v) => !v)}
          />
        </div>
      </Editorial3DCard>
    );
  }

  /* ---------------- STATION 03 — TECHNOLOGY (LEFT) ---------------- */
  if (station.id === 'technology') {
    const activeSkill = SKILL_GROUPS.find((g) => g.id === selectedSkillId) || SKILL_GROUPS[0];
    return (
      <Editorial3DCard
        key="technology"
        side="left"
        phase={phase}
        reducedMotion={reducedMotion}
      >
        <div className="sp-header stagger-1">
          <span className="sp-code">{station.code} · {station.zone}</span>
          <span className="sp-km">{station.kmMark}</span>
        </div>
        <h2 className="sp-title stagger-2" style={{ fontSize: '2.2rem' }}>Technology</h2>
        <p className="sp-subtitle stagger-2">Explore skills by category or click 3D nodes.</p>

        <div className="context-chip-tabs stagger-3">
          {SKILL_GROUPS.map((grp) => (
            <button
              key={grp.id}
              type="button"
              className={`exhibit-tab ${grp.id === activeSkill.id ? 'is-active' : ''}`}
              onClick={() => setSelectedSkillId(grp.id)}
            >
              {grp.title}
            </button>
          ))}
        </div>

        <div className="context-readout parallax-pop stagger-3">
          <div className="editorial-section-kicker">{activeSkill.category}</div>
          <p className="sp-body" style={{ marginTop: 0, fontSize: '0.86rem' }}>
            {activeSkill.summary}
          </p>
          <div className="chip-row" style={{ marginTop: 8 }}>
            {activeSkill.skills.map((s) => (
              <span key={s} className="tech-chip">{s}</span>
            ))}
          </div>
        </div>

        <div className="stagger-4">
          <NavRow exploreLabel="Explore More" onExplore={() => onSelectSkill(activeSkill)} />
        </div>
      </Editorial3DCard>
    );
  }

  /* ---------------- STATION 04 — PROJECTS (RIGHT) ---------------- */
  if (station.id === 'projects') {
    const activeProj = PROJECTS[selectedProjectIdx];
    return (
      <Editorial3DCard
        key="projects"
        side="right"
        phase={phase}
        reducedMotion={reducedMotion}
      >
        <div className="sp-header stagger-1">
          <span className="sp-code">{station.code} · {station.zone}</span>
          <span className="sp-km">{station.kmMark}</span>
        </div>

        <div className="showcase-switcher stagger-2" role="tablist">
          {PROJECTS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedProjectIdx}
              className={`showcase-tab ${idx === selectedProjectIdx ? 'is-active' : ''}`}
              onClick={() => setSelectedProjectIdx(idx)}
            >
              <span>0{idx + 1}</span> {p.name}
            </button>
          ))}
        </div>

        <div className="parallax-pop stagger-2" style={{ marginTop: 12 }}>
          <span className="editorial-section-kicker">
            {activeProj.role} · {activeProj.status}
          </span>
          <h2 className="sp-title" style={{ fontSize: '2.2rem', marginTop: 2 }}>
            {activeProj.name}
          </h2>
          <p className="sp-subtitle">{activeProj.tagline}</p>
          <p className="sp-body" style={{ fontSize: '0.86rem' }}>{activeProj.summary}</p>
        </div>

        <div className="context-readout stagger-3">
          <div className="editorial-section-kicker">Problem Addressed</div>
          <p className="sp-body" style={{ marginTop: 0, fontSize: '0.84rem' }}>
            {activeProj.problem}
          </p>
          <div className="chip-row" style={{ marginTop: 8 }}>
            {activeProj.technologies.map((t) => (
              <span key={t} className="tech-chip">{t}</span>
            ))}
          </div>
        </div>

        <div className="stagger-4">
          <NavRow exploreLabel="Explore More" onExplore={() => onSelectProject(activeProj)} />
        </div>
      </Editorial3DCard>
    );
  }

  /* ---------------- STATION 05 — EXPERIENCE (LEFT) ---------------- */
  if (station.id === 'achievements') {
    const activeExp = EXPERIENCES.find((e) => e.id === selectedExpId) || EXPERIENCES[0];
    return (
      <Editorial3DCard
        key="experience-slot"
        side="left"
        phase={phase}
        reducedMotion={reducedMotion}
      >
        <div className="sp-header stagger-1">
          <span className="sp-code">{station.code} · {station.zone}</span>
          <span className="sp-km">{station.kmMark}</span>
        </div>
        <h2 className="sp-title stagger-2" style={{ fontSize: '2.2rem' }}>Experience</h2>
        <p className="sp-subtitle stagger-2">Leadership, campus outreach &amp; global exchange.</p>

        <div className="exp-timeline stagger-3">
          {EXPERIENCES.map((exp) => (
            <button
              key={exp.id}
              type="button"
              className={`exp-node-btn ${exp.id === activeExp.id ? 'is-active' : ''}`}
              onClick={() => setSelectedExpId(exp.id)}
            >
              <div className="exp-node-head">
                <span className="exp-node-title">{exp.title.split('—')[0].trim()}</span>
                <span className="exp-node-period">{exp.period}</span>
              </div>
              <div className="exp-node-meta">{exp.metric} · {exp.role}</div>
            </button>
          ))}
        </div>

        <div className="context-readout parallax-pop stagger-3">
          <div className="editorial-section-kicker">{activeExp.organization}</div>
          <p className="sp-body" style={{ marginTop: 0, fontSize: '0.84rem' }}>
            {activeExp.highlights[0]}
          </p>
        </div>

        <div className="stagger-4">
          <NavRow exploreLabel="Explore More" onExplore={() => onExploreStation('experience')} />
        </div>
      </Editorial3DCard>
    );
  }

  /* ---------------- STATION 06 — MY JOURNEY (RIGHT) ---------------- */
  if (station.id === 'experience') {
    const allItems = [
      ...ACHIEVEMENTS.academics.map((a) => ({ kind: 'academics' as const, title: a.title, tag: a.detail })),
      ...ACHIEVEMENTS.hackathons.map((h) => ({ kind: 'hackathons' as const, title: h.name, tag: h.status })),
      ...ACHIEVEMENTS.certifications.map((c) => ({ kind: 'certifications' as const, title: c.title, tag: c.issuer })),
    ];
    const shown =
      journeyFilter === 'all'
        ? allItems.slice(0, 5)
        : allItems.filter((i) => i.kind === journeyFilter).slice(0, 5);

    return (
      <Editorial3DCard
        key="my-journey-slot"
        side="right"
        phase={phase}
        reducedMotion={reducedMotion}
      >
        <div className="sp-header stagger-1">
          <span className="sp-code">{station.code} · {station.zone}</span>
          <span className="sp-km">{station.kmMark}</span>
        </div>
        <h2 className="sp-title stagger-2" style={{ fontSize: '2.2rem' }}>My Journey</h2>
        <p className="sp-subtitle stagger-2">Academic honors, hackathons &amp; certifications.</p>

        <div className="exhibit-tabs stagger-3">
          {([
            ['all', 'Highlights'],
            ['academics', 'Academics'],
            ['hackathons', 'Hackathons'],
            ['certifications', 'Certs'],
          ] as const).map(([val, lbl]) => (
            <button
              key={val}
              type="button"
              className={`exhibit-tab ${journeyFilter === val ? 'is-active' : ''}`}
              onClick={() => setJourneyFilter(val)}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="exhibit-list parallax-pop stagger-3">
          {shown.map((item) => (
            <div key={item.title} className="exhibit-item">
              <span className="exhibit-item-name" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: '0.82rem' }}>
                {item.kind === 'certifications' ? (
                  <CheckCircle2 size={14} color="#85865C" />
                ) : (
                  <Award size={14} color="#C97857" />
                )}
                {item.title}
              </span>
              <span className="exhibit-item-badge">{item.tag}</span>
            </div>
          ))}
        </div>

        <div className="stagger-4">
          <NavRow exploreLabel="Explore More" onExplore={() => onExploreStation('achievements')} />
        </div>
      </Editorial3DCard>
    );
  }

  return null;
};
