import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cpu,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  OWNER,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
  type SkillGroup,
  type StationId,
} from '../data/portfolioData';

export type DrawerPayload =
  | { type: 'station'; id: StationId }
  | { type: 'skill'; skill: SkillGroup }
  | { type: 'project'; project: ProjectItem }
  | null;

interface DetailDrawerProps {
  payload: DrawerPayload;
  onClose: () => void;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({ payload, onClose }) => {
  const [linkedinNotice, setLinkedinNotice] = useState(false);

  if (!payload) return null;

  const renderBody = () => {
    /* ---------- INDIVIDUAL SKILL GROUP ---------- */
    if (payload.type === 'skill') {
      const s = payload.skill;
      return (
        <>
          <div className="drawer-eyebrow" style={{ color: s.color }}>
            STN 03 · {s.category}
          </div>
          <h2 className="drawer-title">{s.title}</h2>
          <p className="drawer-lead">{s.summary}</p>
          <div className="drawer-section">
            <div className="drawer-section-label">Technologies & Competencies</div>
            <div className="chip-row">
              {s.skills.map((item) => (
                <span
                  key={item}
                  className="tech-chip"
                  style={{ borderColor: `${s.color}66` }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="drawer-section">
            <div className="drawer-section-label">All Technical Domains</div>
            <div className="glass-list">
              {SKILL_GROUPS.map((grp) => (
                <div key={grp.id} className="glass-row">
                  <div className="glass-row-head">
                    <span className="glass-row-title">{grp.title}</span>
                    <span className="glass-row-badge">{grp.category}</span>
                  </div>
                  <div className="glass-row-desc">{grp.skills.join(' · ')}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      );
    }

    /* ---------- INDIVIDUAL PROJECT ---------- */
    if (payload.type === 'project') {
      const p = payload.project;
      return (
        <>
          <div className="drawer-eyebrow" style={{ color: p.accent }}>
            STN 04 · {p.category}
          </div>
          <h2 className="drawer-title">{p.name}</h2>
          <p className="drawer-lead" style={{ color: '#354B4B', marginTop: 8 }}>
            {p.tagline}
          </p>
          <div className="metric-pair" style={{ marginTop: 18 }}>
            <div className="metric-tile">
              <div className="metric-label">Role</div>
              <div className="metric-val" style={{ fontSize: '1.05rem', color: '#252B2D' }}>
                {p.role}
              </div>
            </div>
            <div className="metric-tile">
              <div className="metric-label">Stage</div>
              <div className="metric-val" style={{ fontSize: '1.05rem', color: '#947B4F' }}>
                {p.status}
              </div>
            </div>
          </div>
          <p className="drawer-lead">{p.summary}</p>
          <div className="drawer-section">
            <div className="drawer-section-label">Problem Being Addressed</div>
            <p className="drawer-lead" style={{ marginTop: 0 }}>
              {p.problem}
            </p>
          </div>
          <div className="drawer-section">
            <div className="drawer-section-label">Key Features &amp; Contribution</div>
            <ul className="bullet-list">
              {p.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="drawer-section">
            <div className="drawer-section-label">Stack & Focus Areas</div>
            <div className="chip-row">
              {p.technologies.map((t) => (
                <span key={t} className="tech-chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="drawer-section">
            <div className="drawer-section-label">Links</div>
            <p className="glass-row-desc" style={{ marginTop: 0 }}>
              Repository and live deployment links will be published here once publicly released. No placeholder links are shown.
            </p>
          </div>
        </>
      );
    }

    /* ---------- STATION OVERVIEWS ---------- */
    switch (payload.id) {
      case 'about':
        return (
          <>
            <div className="drawer-eyebrow">STN 02 · IDENTITY PAVILION</div>
            <h2 className="drawer-title">{OWNER.name}</h2>
            <p className="drawer-lead" style={{ marginTop: 8, color: '#354B4B' }}>
              {OWNER.degree} · {OWNER.college}
            </p>
            <p className="drawer-lead">{OWNER.bio}</p>

            <div className="drawer-section">
              <div className="drawer-section-label">Academic Highlights</div>
              <div className="metric-pair">
                {OWNER.academics.map((a) => (
                  <div key={a.label} className="metric-tile">
                    <div className="metric-label">{a.label}</div>
                    <div className="metric-val">{a.value}</div>
                    <div className="metric-sub">{a.note}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="drawer-section">
              <div className="drawer-section-label">Focus Areas</div>
              <div className="chip-row">
                {OWNER.interests.map((item) => (
                  <span key={item} className="tech-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </>
        );

      case 'technology':
        return (
          <>
            <div className="drawer-eyebrow">STN 03 · SYSTEMS DECK</div>
            <h2 className="drawer-title">TECHNOLOGY & SKILLS</h2>
            <p className="drawer-lead">
              A structured overview of the languages, frameworks, AI/ML workflows, tools, and leadership capabilities developed through coursework and projects.
            </p>
            <div className="drawer-section">
              <div className="glass-list">
                {SKILL_GROUPS.map((grp) => (
                  <div key={grp.id} className="glass-row">
                    <div className="glass-row-head">
                      <span className="glass-row-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <Cpu size={14} color={grp.color} />
                        {grp.title}
                      </span>
                      <span className="glass-row-badge" style={{ color: grp.color }}>
                        {grp.category}
                      </span>
                    </div>
                    <div className="chip-row" style={{ marginTop: 10 }}>
                      {grp.skills.map((skill) => (
                        <span key={skill} className="tech-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case 'projects':
        return (
          <>
            <div className="drawer-eyebrow">STN 04 · INNOVATION SECTOR</div>
            <h2 className="drawer-title">PROJECT UNIVERSE</h2>
            <p className="drawer-lead">
              Explore both architectural monuments directly in the 3D scene or review full summaries below.
            </p>
            <div className="drawer-section">
              <div className="glass-list">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="glass-row" style={{ borderColor: `${proj.accent}44` }}>
                    <div className="glass-row-head">
                      <span className="glass-row-title">{proj.name}</span>
                      <span className="glass-row-badge" style={{ color: proj.accent }}>
                        {proj.role}
                      </span>
                    </div>
                    <div className="glass-row-desc" style={{ color: '#252B2D', fontWeight: 500 }}>
                      {proj.tagline}
                    </div>
                    <div className="glass-row-desc">{proj.summary}</div>
                    <div className="glass-row-desc" style={{ color: '#252B2D', marginTop: 8 }}>
                      <strong>Problem:</strong> {proj.problem}
                    </div>
                    <ul className="bullet-list" style={{ marginTop: 12 }}>
                      {proj.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                    <div className="chip-row" style={{ marginTop: 12 }}>
                      {proj.technologies.map((t) => (
                        <span key={t} className="tech-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case 'achievements':
        return (
          <>
            <div className="drawer-eyebrow">STN 05 · EXHIBITION HALL</div>
            <h2 className="drawer-title">ACHIEVEMENTS & HONORS</h2>
            <p className="drawer-lead">
              Curated milestones across national hackathons, verified certifications, and academic excellence.
            </p>

            <div className="drawer-section">
              <div className="drawer-section-label">Hackathons & Competitions</div>
              <div className="glass-list">
                {ACHIEVEMENTS.hackathons.map((h) => (
                  <div key={h.name} className="glass-row">
                    <div className="glass-row-head">
                      <span className="glass-row-title">{h.name}</span>
                      <span className="glass-row-badge">{h.status}</span>
                    </div>
                    <div className="glass-row-desc">{h.tier} Level Competition</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="drawer-section">
              <div className="drawer-section-label">Certifications</div>
              <div className="glass-list">
                {ACHIEVEMENTS.certifications.map((c) => (
                  <div key={c.title} className="glass-row">
                    <div className="glass-row-head">
                      <span className="glass-row-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <CheckCircle2 size={14} color="#719D98" />
                        {c.title}
                      </span>
                      <span className="glass-row-badge">{c.issuer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="drawer-section">
              <div className="drawer-section-label">Academic & Special Achievements</div>
              <div className="glass-list">
                {ACHIEVEMENTS.academics.map((a) => (
                  <div key={a.title} className="glass-row">
                    <div className="glass-row-head">
                      <span className="glass-row-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <Award size={14} color="#C5A878" />
                        {a.title}
                      </span>
                      <span className="glass-row-badge">{a.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case 'experience':
        return (
          <>
            <div className="drawer-eyebrow">STN 06 · SKYLINE VIADUCT</div>
            <h2 className="drawer-title">EXPERIENCE & LEADERSHIP</h2>
            <p className="drawer-lead">
              Campus leadership, global academic exchange, and community-focused engineering outreach.
            </p>
            <div className="drawer-section">
              <div className="glass-list">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="glass-row" style={{ borderColor: `${exp.accent}44` }}>
                    <div className="glass-row-head">
                      <span className="glass-row-title">{exp.title}</span>
                      <span className="glass-row-badge" style={{ color: exp.accent }}>
                        {exp.period}
                      </span>
                    </div>
                    <div className="glass-row-desc" style={{ color: '#354B4B' }}>
                      {exp.organization} · {exp.role} · {exp.metric}
                    </div>
                    <ul className="bullet-list" style={{ marginTop: 12 }}>
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case 'contact':
      default:
        return (
          <>
            <div className="drawer-eyebrow">STN 07 · FINAL DESTINATION</div>
            <h2 className="drawer-title">LET&apos;S CONNECT.</h2>
            <p className="drawer-lead">
              Thank you for riding through The Journey. Reach out for collaborations, AI software projects, hackathons, or student community initiatives.
            </p>
            <div className="contact-cta-stack">
              <a className="contact-link-btn" href={`mailto:${OWNER.email}`}>
                <span className="contact-link-left">
                  <Mail size={18} color="#C5A878" />
                  <span>
                    <div className="contact-link-label">Contact via Email</div>
                    <div className="contact-link-sub">{OWNER.email}</div>
                  </span>
                </span>
                <ArrowUpRight size={16} color="#94a3b8" />
              </a>

              <a
                className="contact-link-btn"
                href={OWNER.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-link-left">
                  <Github size={18} color="#C5A878" />
                  <span>
                    <div className="contact-link-label">Visit GitHub</div>
                    <div className="contact-link-sub">github.com/AthistaK</div>
                  </span>
                </span>
                <ArrowUpRight size={16} color="#94a3b8" />
              </a>

              {OWNER.linkedinUrl ? (
                <a
                  className="contact-link-btn"
                  href={OWNER.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-link-left">
                    <Linkedin size={18} color="#C5A878" />
                    <span>
                      <div className="contact-link-label">Visit LinkedIn</div>
                      <div className="contact-link-sub">Open profile</div>
                    </span>
                  </span>
                  <ArrowUpRight size={16} color="#94a3b8" />
                </a>
              ) : (
                <button
                  type="button"
                  className="contact-link-btn"
                  style={{ width: '100%', textAlign: 'left' }}
                  onClick={() => setLinkedinNotice((v) => !v)}
                >
                  <span className="contact-link-left">
                    <Linkedin size={18} color="#719D98" />
                    <span>
                      <div className="contact-link-label">Visit LinkedIn</div>
                      <div className="contact-link-sub">
                        {linkedinNotice
                          ? 'LinkedIn profile URL coming soon'
                          : 'Profile URL pending'}
                      </div>
                    </span>
                  </span>
                  <Sparkles size={15} color="#C5A878" />
                </button>
              )}
            </div>
            <div className="drawer-section" style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94a3b8', fontSize: '0.82rem' }}>
              <MapPin size={14} color="#C5A878" />
              Francis Xavier Engineering College · India
            </div>
          </>
        );
    }
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="drawer-sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4 }}>
          <button
            type="button"
            className="close-icon-btn"
            onClick={onClose}
            aria-label="Close panel"
          >
            <X size={18} />
          </button>
        </div>
        {renderBody()}
      </div>
    </div>
  );
};
