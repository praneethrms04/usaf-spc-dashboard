import { useLocation } from 'react-router-dom';
import { PRIMARY_NAV, SECONDARY_NAV } from '@/router/navigation';

// Generic stand-in for nav destinations that don't have a real screen yet.
const PlaceholderPage = () => {
  const { pathname } = useLocation();
  const item = [...PRIMARY_NAV, ...SECONDARY_NAV].find((n) => n.path === pathname);
  const title = item?.label ?? 'Page';

  return (
    <>
      <h1 className="page-title">
        {item && <item.icon size={20} />}
        {title}
      </h1>
      <section className="panel">
        <p style={{ padding: 24, color: '#64748b' }}>
           “{title}” coming soon
        </p>
      </section>
    </>
  );
};

export default PlaceholderPage;
