import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminDashboard } from './AdminDashboard';
import { AdminAbout } from './AdminAbout';
import { AdminSkills } from './AdminSkills';
import { AdminProjects } from './AdminProjects';
import { AdminExperience } from './AdminExperience';
import { AdminEducation } from './AdminEducation';
import { AdminMessages } from './AdminMessages';
import { AdminSettings } from './AdminSettings';
import { Toast } from '../../components/common/Toast';

export const AdminDashboardContainer = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard setActiveTab={setActiveTab} />;
      case 'about':
        return <AdminAbout />;
      case 'skills':
        return <AdminSkills />;
      case 'projects':
        return <AdminProjects />;
      case 'experience':
        return <AdminExperience />;
      case 'education':
        return <AdminEducation />;
      case 'messages':
        return <AdminMessages />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <AdminDashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
      <Toast />
    </AdminLayout>
  );
};

export default AdminDashboardContainer;
