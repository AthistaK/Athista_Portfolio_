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

interface StationPanelProps {
  station: StationMeta;
  visible: boolean;
  onExploreStation: (id: StationId) => void;
  onSelectStation: (station: StationMeta) => void;
  onSelectSkill: (skill: SkillGroup) => void;
  onSelectProject: (project: ProjectItem) => void;
}

type ExhibitTab = 'hackathons' | 'certifications' | 'academics';

export const StationPanel: React.FC<StationPanelProps> = ({
  station,
  visible,
  onExploreStation,
  onSelectStation,
  onSelectSkill,
  onSelectProject,
}) => {
  const [exhibitTab, setExhibitTab] = useState<ExhibitTab>('hackathons');
  const [expanded, setExpanded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [allowTilt, setAllowTilt] = useState(false);

  // Enable subtle 3D pointer tilt only on desktop pointers with motion allowed
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAllowTilt(fine && !reduced);
  }, []);

  // Collapse in-place panel whenever the active station changes
  useEffect(() => {
    setExpanded(false);
    setTilt({ rx: 0, ry: 0 });
  }, [station.id]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    // Restrained, professional ±3.2deg tilt (never shakes or spins)
    setTilt({
      rx: -py * 3.2,
      ry: px * 3.2,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const renderContent = () => {
    switch (station.id) {
      /* ---------- STATION 02: ABOUT (LAYERED EDITORIAL INTERACTIVE CARD) ---------- */
      case 'about':
        return (
          <>
            <div className="about-composition">
              <div className="about-portrait-bezel">
                <div className="about-portrait-inner">
                  {OWNER.portraitUrl && (
                    <img src={OWNER.portraitUrl} alt={OWNER.name} />
                  )}
                </div>
              </div>
              <div>
                <h2 className="sp-title">{OWNER.name}</h2>
                <p className="sp-subtitle">{OWNER.degree}</p>
                <p className="sp-college">{OWNER.college}</p>
                <p className="sp-body">{OWNER.bio}</p>
              </div>
            </div>

            <div className="about-metrics-row">
              {OWNER.academics.map((a) => (
                <div key={a.label} className="stat-card">
                  <div className="stat-card-label">{a.label}</div>
                  <div className="stat-card-value">{a.value}</div>
                  <div className="stat-card-note">{a.note}</div>
                </div>
              ))}
            </div>

            {/* Smooth in-place expandable editorial panel */}
            <div className={`editorial-expand ${expanded ? 'is-open' : ''}`} aria-hidden={!expanded}>
              <div className="editorial-expand-inner">
                <div className="editorial-expand-grid">
                  <div>
                    <div className="editorial-section-kicker">Areas of Focus</div>
                    <div className="chip-row">
                      {OWNER.interests.map((item) => (
                        <span key={item} className="tech-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="editorial-section-kicker">Academic Profile</div>
                    <p className="sp-body" style={{ marginTop: 0 }}>
                      Pursuing Computer Science &amp; Engineering with a strong foundation in
                      applied AI, software development, and student community leadership.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        );

      case 'technology':
        return (
          <>
            <h2 className="sp-title">Technology &amp; Skills</h2>
            <p className="sp-subtitle">
              Interactive systems grouped across languages, AI, and engineering foundations.
            </p>
            <div className="skill-grid-panel">
              {SKILL_GROUPS.slice(0, 6).map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  className="skill-group-card"
                  onClick={() => onSelectSkill(grp)}
                >
                  <div className="skill-group-card-title">{grp.title}</div>
                  <div className="skill-group-card-list">{grp.skills.join(' · ')}</div>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="skill-group-card"
              style={{ width: '100%', marginTop: 8 }}
              onClick={() => onSelectSkill(SKILL_GROUPS[6])}
            >
              <div className="skill-group-card-title">{SKILL_GROUPS[6].title}</div>
              <div className="skill-group-card-list">{SKILL_GROUPS[6].skills.join(' · ')}</div>
            </button>
          </>
        );

      case 'projects':
        return (
          <>
            <h2 className="sp-title">Projects</h2>
            <p className="sp-subtitle">
              Distinct flagship builds focused on accessibility and AI career readiness.
            </p>
            <div className="project-pair-grid">
              {PROJECTS.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  className="project-preview-card"
                  onClick={() => onSelectProject(proj)}
                >
                  <span className="project-preview-role">{proj.role}</span>
                  <span className="project-preview-name">{proj.name}</span>
                  <span className="project-preview-tag">{proj.tagline}</span>
                  <span className="project-preview-cta">
                    Explore {proj.name}
                    <ChevronRight size={15} />
                  </span>
                </button>
              ))}
            </div>
          </>
        );

      case 'achievements':
        return (
          <>
            <h2 className="sp-title">Achievements</h2>
            <p className="sp-subtitle">
              Hackathon shortlists, verified certifications, and academic honors.
            </p>
            <div className="exhibit-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={exhibitTab === 'hackathons'}
                className={`exhibit-tab ${exhibitTab === 'hackathons' ? 'is-active' : ''}`}
                onClick={() => setExhibitTab('hackathons')}
              >
                Hackathons (6)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={exhibitTab === 'certifications'}
                className={`exhibit-tab ${exhibitTab === 'certifications' ? 'is-active' : ''}`}
                onClick={() => setExhibitTab('certifications')}
              >
                Certifications (4)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={exhibitTab === 'academics'}
                className={`exhibit-tab ${exhibitTab === 'academics' ? 'is-active' : ''}`}
                onClick={() => setExhibitTab('academics')}
              >
                Academic Honors (6)
              </button>
            </div>

            <div className="exhibit-list">
              {exhibitTab === 'hackathons' &&
                ACHIEVEMENTS.hackathons.map((h) => (
                  <div key={h.name} className="exhibit-item">
                    <span className="exhibit-item-name">{h.name}</span>
                    <span className="exhibit-item-badge">{h.status}</span>
                  </div>
                ))}
              {exhibitTab === 'certifications' &&
                ACHIEVEMENTS.certifications.map((c) => (
                  <div key={c.title} className="exhibit-item">
                    <span
                      className="exhibit-item-name"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                    >
                      <CheckCircle2 size={15} color="#85865C" />
                      {c.title}
                    </span>
                    <span className="exhibit-item-badge">{c.issuer}</span>
                  </div>
                ))}
              {exhibitTab === 'academics' &&
                ACHIEVEMENTS.academics.map((a) => (
                  <div key={a.title} className="exhibit-item">
                    <span
                      className="exhibit-item-name"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                    >
                      <Award size={15} color="#C97857" />
                      {a.title}
                    </span>
                    <span className="exhibit-item-badge">{a.detail}</span>
                  </div>
                ))}
            </div>
          </>
        );

      case 'experience':
        return (
          <>
            <h2 className="sp-title">Experience &amp; Leadership</h2>
            <p className="sp-subtitle">
              Campus leadership, community outreach, and global academic exchange.
            </p>
            <div className="exp-timeline">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="exp-node">
                  <div className="exp-node-head">
                    <span className="exp-node-title">{exp.title}</span>
                    <span className="exp-node-period">{exp.period}</span>
                  </div>
                  <div className="exp-node-meta">
                    {exp.organization} · {exp.role} · {exp.metric}
                  </div>
                  <div className="exp-node-desc">{exp.highlights[0]}</div>
                </div>
              ))}
            </div>
          </>
        );

      default:
        return (
          <>
            <h2 className="sp-title">{station.title}</h2>
            <p className="sp-subtitle">{station.subtitle}</p>
          </>
        );
    }
  };

  const handlePrimaryExplore = () => {
    if (station.id === 'about') {
      setExpanded((prev) => !prev);
      return;
    }
    onExploreStation(station.id);
  };

  return (
    <div
      className={`station-card-anchor ${expanded ? 'is-expanded' : ''} ${
        !visible ? 'is-hidden' : ''
      }`}
      aria-hidden={!visible}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="station-card-tilt"
        style={{
          transform: allowTilt
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
            : undefined,
        }}
      >
        <div className="station-card-backplate" aria-hidden="true" />
        <aside className="station-stage-panel">
          {/* Keyed content container animates independently on station switches */}
          <div key={station.id} className="card-content-stage">
            <div className="sp-header">
              <span className="sp-code">
                {station.code} · {station.zone}
              </span>
              <span className="sp-km">{station.kmMark}</span>
            </div>

            {renderContent()}

            <div className="sp-actions" style={{ justifyContent: 'space-between' }}>
              <button
                type="button"
                className="explore-more-link"
                onClick={handlePrimaryExplore}
                aria-expanded={station.id === 'about' ? expanded : undefined}
              >
                <span>{station.id === 'about' && expanded ? 'Show Less' : 'Explore More'}</span>
                <span className="explore-arrow">
                  {station.id === 'about' && expanded ? (
                    <Minus size={16} />
                  ) : (
                    <MoveRight size={19} strokeWidth={1.6} />
                  )}
                </span>
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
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
          </div>
        </aside>
      </div>
    </div>
  );
};
