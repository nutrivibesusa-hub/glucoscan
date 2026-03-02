/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import MoodTracker from './components/MoodTracker';
import StressAnalysis from './components/StressAnalysis';
import Science from './components/Science';
import Profile from './components/Profile';
import MealPlanner from './components/MealPlanner';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Expose to window for components to trigger navigation
  (window as any).setActiveTab = setActiveTab;

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard />;
      case 'scan':
        return <Scanner />;
      case 'mood':
        return <MoodTracker />;
      case 'stress':
        return <StressAnalysis />;
      case 'science':
        return <Science />;
      case 'profile':
        return <Profile />;
      case 'meal-plan': // Hidden tab for now, can be accessed from dashboard
        return <MealPlanner />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

