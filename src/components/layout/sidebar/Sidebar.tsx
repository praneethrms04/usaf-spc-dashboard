import { NavLink } from 'react-router-dom';
import { PanelIcon } from '@/components/icons';
import { PRIMARY_NAV, SECONDARY_NAV, type NavItem } from '@/router/navigation';
import './Sidebar.css';

const Sidebar = () => {
  const renderItem = ({ label, path, icon: Icon }: NavItem) => (
    <li key={label}>
      <NavLink
        to={path}
        className={({ isActive }) => `nav-item${isActive ? ' is-active' : ''}`}
      >
        <span className="nav-icon">
          <Icon size={18} />
        </span>
        <span className="nav-label">{label}</span>
      </NavLink>
    </li>
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-head">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            {/* Stylized USAF wings mark */}
            <svg width="30" height="30" viewBox="0 0 48 48" fill="none">
              <path d="M24 6l3 9 9 2-7 5 2 9-7-5-7 5 2-9-7-5 9-2z" fill="#fff" />
              <path d="M2 22c8 1 14 4 22 4s14-3 22-4c-8 5-14 8-22 8S10 27 2 22z" fill="#9bb4e8" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">USAF - SPC</span>
            <span className="brand-sub">Digital Student Processing</span>
          </span>
        </div>
        <button type="button" className="collapse-btn" aria-label="Collapse sidebar">
          <PanelIcon size={18} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul>{PRIMARY_NAV.map(renderItem)}</ul>
        <div className="nav-divider" />
        <ul>{SECONDARY_NAV.map(renderItem)}</ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
