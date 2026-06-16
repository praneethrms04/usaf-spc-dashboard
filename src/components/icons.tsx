// Inline SVG icons. The assignment forbids external UI/icon libraries, so each
// icon is a small hand-rolled component. They inherit color via `currentColor`
// and size via the `size` prop (default 18).

interface IconProps {
  size?: number;
  className?: string;
}

const svgProps = (size: number) => {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
};

export const DashboardIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <rect x="3" y="3" width="7" height="9" rx="1" />
    <rect x="14" y="3" width="7" height="5" rx="1" />
    <rect x="14" y="12" width="7" height="9" rx="1" />
    <rect x="3" y="16" width="7" height="5" rx="1" />
  </svg>
);

export const StudentsIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20c0-3 3-5 6-5s6 2 6 5" />
    <path d="M16 3.5a3 3 0 0 1 0 5.5" />
    <path d="M21 20c0-2.5-1.8-4.3-4-4.8" />
  </svg>
);

export const DocIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M6 2h8l4 4v16H6z" />
    <path d="M14 2v4h4" />
    <path d="M9 13h6M9 17h6M9 9h2" />
  </svg>
);

export const ImportIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M12 3v12" />
    <path d="M8 11l4 4 4-4" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);

export const MegaphoneIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M3 11v2a1 1 0 0 0 1 1h2l9 5V5L6 10H4a1 1 0 0 0-1 1z" />
    <path d="M18 9a3 3 0 0 1 0 6" />
  </svg>
);

export const CalendarIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <rect x="3" y="4" width="18" height="17" rx="2" />
    <path d="M3 9h18M8 2v4M16 2v4" />
  </svg>
);

export const GraphIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <circle cx="5" cy="6" r="2" />
    <circle cx="19" cy="6" r="2" />
    <circle cx="12" cy="18" r="2" />
    <path d="M6.7 7.3 11 16M17.3 7.3 13 16M7 6h10" />
  </svg>
);

export const PolicyIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M4 4h11l5 5v11H4z" />
    <path d="M9 13h6M9 16h6" />
    <path d="M12 4v5h5" opacity="0" />
  </svg>
);

export const ContactIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="9" cy="11" r="2" />
    <path d="M5.5 16c.5-1.7 2-2.5 3.5-2.5s3 .8 3.5 2.5M15 9h4M15 13h4" />
  </svg>
);

export const QuestionIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2 2-2 3" />
    <path d="M12 17h.01" />
  </svg>
);

export const LinkIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M10 13a3 3 0 0 0 4.3.4l3-3a3 3 0 0 0-4.2-4.2l-1.5 1.5" />
    <path d="M14 11a3 3 0 0 0-4.3-.4l-3 3a3 3 0 0 0 4.2 4.2l1.5-1.5" />
  </svg>
);

export const ShieldIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
  </svg>
);

export const SettingsIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 14H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 4.6V4a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 21 10h0a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z" />
  </svg>
);

export const FeedbackIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M4 5h16v11H8l-4 4z" />
    <path d="M8 9h8M8 12h5" />
  </svg>
);

export const NotesIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 7h8M8 11h8M8 15h5" />
  </svg>
);

export const BellIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M18 9a6 6 0 0 0-12 0c0 6-3 7-3 7h18s-3-1-3-7" />
    <path d="M13.7 20a2 2 0 0 1-3.4 0" />
  </svg>
);

export const UserIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </svg>
);

export const SearchIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const SlidersIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M4 8h10M18 8h2M4 16h2M10 16h10" />
    <circle cx="16" cy="8" r="2" />
    <circle cx="8" cy="16" r="2" />
  </svg>
);

export const SheetIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M4 9h16M9 3v18" />
  </svg>
);

export const ExportIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M12 16V4" />
    <path d="m8 8 4-4 4 4" />
    <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);

export const ExpandIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M9 4H4v5M20 9V4h-5M15 20h5v-5M4 15v5h5" />
  </svg>
);

export const ChevronDownIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const CloseIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

// Small solid triangle shown before each Student ID (a row-expand affordance).
export const CaretRightIcon = ({ size = 18, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M9 6l6 6-6 6z" />
  </svg>
);

export const RefreshIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <path d="M21 12a9 9 0 1 1-2.6-6.3" />
    <path d="M21 4v5h-5" />
  </svg>
);

export const PauseIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10 9v6M14 9v6" />
  </svg>
);

export const PanelIcon = ({ size = 18, className }: IconProps) => (
  <svg {...svgProps(size)} className={className}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M9 4v16" />
  </svg>
);
