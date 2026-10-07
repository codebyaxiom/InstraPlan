import React, { useState } from 'react';
import { AppProvider } from './context/AppContext.jsx';
import { useAppContext } from './hooks/useAppContext.js';
import AppShell from './components/layout/AppShell.jsx';
import RolePage from './pages/RolePage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import SchedulePage from './pages/SchedulePage.jsx';
import ProjectForm from './components/projects/ProjectForm.jsx';
import TaskForm from './components/tasks/TaskForm.jsx';
import TaskDetailPanel from './components/tasks/TaskDetailPanel.jsx';
import RoleManager from './components/roles/RoleManager.jsx';
import ScheduleForm from './components/schedule/ScheduleForm.jsx';
import ConfirmModal from './components/ui/ConfirmModal.jsx';
import InstructorReportModal from './components/reports/InstructorReportModal.jsx';

function MainApp() {
  const { ui, setActiveTask, confirmState, closeConfirm } = useAppContext();

  // Modals state
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState(null);

  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const [isRoleManagerOpen, setIsRoleManagerOpen] = useState(false);

  const [isScheduleFormOpen, setIsScheduleFormOpen] = useState(false);
  const [scheduleToEdit, setScheduleToEdit] = useState(null);
  const [defaultScheduleDay, setDefaultScheduleDay] = useState('monday');
  const [defaultScheduleTime, setDefaultScheduleTime] = useState('09:00');

  const [isAccomplishmentReportOpen, setIsAccomplishmentReportOpen] = useState(false);

  // Modal Triggers
  const handleOpenNewProject = () => {
    setProjectToEdit(null);
    setIsProjectFormOpen(true);
  };

  const handleEditProject = (project) => {
    setProjectToEdit(project);
    setIsProjectFormOpen(true);
  };

  const handleOpenNewTask = () => {
    setTaskToEdit(null);
    setIsTaskFormOpen(true);
  };

  const handleEditTask = (task) => {
    setTaskToEdit(task);
    setIsTaskFormOpen(true);
  };

  const handleOpenRoleManager = () => {
    setIsRoleManagerOpen(true);
  };

  const handleOpenNewClass = (day = 'monday', time = '09:00') => {
    setScheduleToEdit(null);
    setDefaultScheduleDay(day);
    setDefaultScheduleTime(time);
    setIsScheduleFormOpen(true);
  };

  const handleEditClass = (scheduleItem) => {
    setScheduleToEdit(scheduleItem);
    setIsScheduleFormOpen(true);
  };

  const handleSelectTask = (task) => {
    setActiveTask(task.id);
  };

  const handleCloseDetailPanel = () => {
    setActiveTask(null);
  };

  return (
    <>
      <AppShell
        onOpenNewProject={handleOpenNewProject}
        onOpenNewTask={handleOpenNewTask}
        onOpenRoleManager={handleOpenRoleManager}
        onOpenAccomplishmentReport={() => setIsAccomplishmentReportOpen(true)}
      >
        {ui.view === 'calendar' ? (
          <CalendarPage
            onNewTask={handleOpenNewTask}
            onSelectTask={handleSelectTask}
          />
        ) : ui.view === 'schedule' ? (
          <SchedulePage
            onNewClass={handleOpenNewClass}
            onEditClass={handleEditClass}
          />
        ) : (
          <RolePage
            onOpenNewProject={handleOpenNewProject}
            onEditProject={handleEditProject}
            onOpenNewTask={handleOpenNewTask}
            onEditTask={handleEditTask}
            onSelectTask={handleSelectTask}
            onOpenAccomplishmentReport={() => setIsAccomplishmentReportOpen(true)}
          />
        )}
      </AppShell>

      {/* Project Form Modal (Create / Edit) */}
      <ProjectForm
        isOpen={isProjectFormOpen}
        onClose={() => setIsProjectFormOpen(false)}
        projectToEdit={projectToEdit}
        defaultRoleId={ui.selectedRoleId}
      />

      {/* Task Form Modal (Create / Edit) */}
      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={() => setIsTaskFormOpen(false)}
        taskToEdit={taskToEdit}
        defaultRoleId={ui.selectedRoleId}
        defaultProjectId={ui.selectedProjectId}
      />

      {/* Role Manager Modal (Create / Edit / Delete Roles) */}
      <RoleManager
        isOpen={isRoleManagerOpen}
        onClose={() => setIsRoleManagerOpen(false)}
      />

      {/* Schedule Form Modal (Create / Edit Recurring Class) */}
      <ScheduleForm
        isOpen={isScheduleFormOpen}
        onClose={() => setIsScheduleFormOpen(false)}
        scheduleToEdit={scheduleToEdit}
        defaultRoleId={ui.selectedRoleId}
        defaultDay={defaultScheduleDay}
        defaultStartTime={defaultScheduleTime}
      />

      {/* Instructor Accomplishment Report Modal */}
      <InstructorReportModal
        isOpen={isAccomplishmentReportOpen}
        onClose={() => setIsAccomplishmentReportOpen(false)}
      />

      {/* Task Detail Slide-In Panel */}
      {ui.activeTaskId && (
        <TaskDetailPanel
          taskId={ui.activeTaskId}
          onClose={handleCloseDetailPanel}
          onEditTask={handleEditTask}
        />
      )}

      {/* Global Confirmation Dialog Modal (Top-Most Layer) */}
      <ConfirmModal
        isOpen={confirmState.isOpen}
        onClose={closeConfirm}
        onConfirm={confirmState.onConfirm || (() => {})}
        title={confirmState.title}
        message={confirmState.message}
        confirmText={confirmState.confirmText}
      />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
