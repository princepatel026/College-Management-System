import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import StudentDashboard from './components/Dashboard/StudentDashboard';
import FacultyDashboard from './components/Dashboard/FacultyDashboard';
import StudentList from './components/Students/StudentList';
import CourseList from './components/Courses/CourseList';
import MarksList from './components/Marks/MarksList';
import FeesList from './components/Fees/FeesList';
import AttendanceList from './components/Attendance/AttendanceList';
import Settings from './components/Settings/Settings';

const AppContent: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [activeItem, setActiveItem] = useState('dashboard');

  if (!isAuthenticated) {
    return isLogin ? 
      <Login onToggleAuth={() => setIsLogin(false)} /> : 
      <Register onToggleAuth={() => setIsLogin(true)} />;
  }

  const getPageTitle = () => {
    switch (activeItem) {
      case 'dashboard': return 'Dashboard';
      case 'students': return 'Students';
      case 'faculty': return 'Faculty';
      case 'courses': return 'Courses';
      case 'marks': return 'Marks';
      case 'fees': return 'Fees';
      case 'attendance': return 'Attendance';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };

  const renderContent = () => {
    switch (activeItem) {
      case 'dashboard':
        if (user?.role === 'admin') return <AdminDashboard />;
        if (user?.role === 'faculty') return <FacultyDashboard />;
        return <StudentDashboard />;
      case 'students':
        return <StudentList />;
      case 'courses':
        return <CourseList />;
      case 'marks':
        return <MarksList />;
      case 'fees':
        return <FeesList />;
      case 'attendance':
        return <AttendanceList />;
      case 'settings':
        return <Settings />;
      default:
        return <AdminDashboard />;
    }
  };

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
    // Implement search functionality
  };

  const handleMessageClick = () => {
    console.log('Messages clicked');
    // Handle message click
  };

  const handleNotificationClick = () => {
    console.log('Notifications clicked');
    // Handle notification click
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      <div className="lg:ml-64">
        <Header 
          title={getPageTitle()} 
          onSearch={handleSearch}
          onMessageClick={handleMessageClick}
          onNotificationClick={handleNotificationClick}
        />
        <main className="p-4 lg:p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;