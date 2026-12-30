import React from 'react';
import { X } from 'lucide-react';
import { STATIONS, type StationMeta } from '../data/portfolioData';

interface StationMenuProps {
  open: boolean;
  activeIndex: number;
  onSelect: (station: StationMeta) => void;
  onClose: () => void;
}

export const StationMenu: React.FC<StationMenuProps> = ({
  open,
  activeIndex,
  onSelect,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="menu-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Station Directory"
      onClick={onClose}
    >
      <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
        <div className="menu-header">
          <div>
            <div className="drawer-eyebrow">TRANSIT DIRECTORY</div>
            <h2 className="menu-title">SELECT DESTINATION</h2>
          </div>
          <button
            type="button"
            className="close-icon-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="station-grid">
          {STATIONS.map((stn) => (
            <button
              key={stn.id}
              type="button"
              className={`station-nav-item ${stn.index === activeIndex ? 'is-active' : ''}`}
              onClick={() => {
                onSelect(stn);
                onClose();
              }}
            >
              <span className="station-nav-code" style={{ color: stn.accent }}>
                {stn.code} · {stn.kmMark}
              </span>
              <span className="station-nav-title">{stn.label}</span>
              <span className="station-nav-sub">{stn.subtitle}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
