import { BellIcon, UserIcon } from '@/components/icons';
import './TopBar.css';

const TopBar = () => {
  return (
    <header className="topbar">
      <div className="topbar-spacer" />
      <div className="topbar-actions">
        <button type="button" className="icon-btn bell" aria-label="Notifications">
          <BellIcon size={20} />
          <span className="bell-dot" />
        </button>
        <button type="button" className="profile-btn">
          <UserIcon size={16} />
          <span>Profile</span>
        </button>
      </div>
    </header>
  );
};

export default TopBar;
