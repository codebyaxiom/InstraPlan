import React, { useState } from 'react';
import Header from './Header.jsx';
import Sidebar from './Sidebar.jsx';
import StatusBar from './StatusBar.jsx';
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

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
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
        }}
      >
        {/* Retractable Left Sidebar */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={toggleSidebar}
          onOpenNewProject={onOpenNewProject}
          onOpenNewTask={onOpenNewTask}
          onOpenRoleManager={onOpenRoleManager}
        />

        {/* Independently Scrollable Main Workspace Content */}
        <main
          id="main-workspace-scroll"
          className="flex-1 flex flex-col gap-6"
          style={{
            overflowY: 'auto',
            height: '100%',
            padding: '1.5rem 2.25rem 3rem',
            minWidth: 0,
            transition: 'padding var(--transition-normal)',
          }}
        >
          {children}

          {/* Clean Bottom Footer */}
          <StatusBar />
        </main>
      </div>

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
