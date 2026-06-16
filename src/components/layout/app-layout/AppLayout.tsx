import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/layout/sidebar/Sidebar';
import TopBar from '@/components/layout/top-bar/TopBar';
import './AppLayout.css';


const AppLayout = () => {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-col">
        <TopBar />
        <main className="content">
          <Suspense fallback={<div className="route-fallback">Loading…</div>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
