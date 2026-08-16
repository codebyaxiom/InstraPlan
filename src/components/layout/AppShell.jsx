import React, { useState } from 'react';
import Header from './Header.jsx';
import Sidebar from './Sidebar.jsx';
import StatusBar from './StatusBar.jsx';
import MobileNavBar from './MobileNavBar.jsx';
import ToastContainer from '../ui/ToastContainer.jsx';
import ConfirmModal from '../ui/ConfirmModal.jsx';
import { useAppContext } from '../../hooks/useAppContext.js';

export default function AppShell({
  children,
  onOpenNewProject,
  onOpenNewTask,
  onOpenRoleManager,
}) {
  const { confirmState, closeConfirm } = useAppContext();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    // If mobile, toggle overlay drawer
    if (window.innerWidth <= 768) {
      setIsMobileSidebarOpen((prev) => !prev);
    } else {
      setIsSidebarCollapsed((prev) => !prev);
    }
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: 'var(--surface-base)',
        position: 'relative',
      }}
    >
      {/* 1. Full-Width Fixed Top Header */}
      <Header
        isSidebarCollapsed={isSidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />

      {/* 2. Main App Viewport Layout */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          overflow: 'hidden',
          width: '100%',
          maxWidth: '1600px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        {/* Mobile Backdrop Overlay */}
        {isMobileSidebarOpen && (
          <div
            onClick={closeMobileSidebar}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              zIndex: 95,
            }}
          />
        )}

        {/* Sidebar (Desktop Inline + Mobile Drawer) */}
        <div
          style={{
            zIndex: isMobileSidebarOpen ? 100 : 30,
            position: isMobileSidebarOpen ? 'fixed' : 'relative',
            top: isMobileSidebarOpen ? 0 : 'auto',
            bottom: isMobileSidebarOpen ? 0 : 'auto',
            left: isMobileSidebarOpen ? 0 : 'auto',
            height: '100%',
            display: isMobileSidebarOpen ? 'flex' : undefined,
          }}
          className={!isMobileSidebarOpen ? 'desktop-only' : ''}
        >
          <Sidebar
            isCollapsed={isMobileSidebarOpen ? false : isSidebarCollapsed}
            onToggleCollapse={() => {
              if (isMobileSidebarOpen) {
                closeMobileSidebar();
              } else {
                toggleSidebar();
              }
            }}
            onOpenNewProject={() => {
              closeMobileSidebar();
              onOpenNewProject();
            }}
            onOpenNewTask={() => {
              closeMobileSidebar();
              onOpenNewTask();
            }}
            onOpenRoleManager={() => {
              closeMobileSidebar();
              onOpenRoleManager();
            }}
          />
        </div>

        {/* Independently Scrollable Main Workspace Content */}
        <main
          id="main-workspace-scroll"
          className="flex-1 flex flex-col gap-6 main-workspace-mobile"
          style={{
            overflowY: 'auto',
            height: '100%',
            padding: '1.5rem 2rem 3rem',
            minWidth: 0,
            transition: 'padding var(--transition-normal)',
          }}
        >
          {children}

          {/* Clean Bottom Footer */}
          <StatusBar />
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <MobileNavBar
        onOpenNewTask={onOpenNewTask}
        onToggleSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
      />

      {/* Floating Toast Notification System */}
      <ToastContainer />

      {/* Global Confirmation Dialog Modal */}
      <ConfirmModal
        isOpen={confirmState.isOpen}
        onClose={closeConfirm}
        onConfirm={confirmState.onConfirm || (() => {})}
        title={confirmState.title}
        message={confirmState.message}
        confirmText={confirmState.confirmText}
      />
    </div>
  );
}
