import React, { useState, useEffect } from 'react';
import Login from '../Login';
import DashboardContent from './DashboardContent';
import { LanguageProvider } from '../../context/LanguageContext';
import { mapStudentList } from '../../utils/studentMapper';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('activeTab') || 'dashboard';
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('isLoggedIn') === 'true';
  });
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    sessionStorage.setItem('isLoggedIn', isLoggedIn);
    localStorage.setItem('activeTab', activeTab);
  }, [isLoggedIn, activeTab]);
  
  const [applicants, setApplicants] = useState(null);

  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchUsers = async () => {
      try {
        const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
        const token = localStorage.getItem('adminToken');
        
        console.log('Fetching users from API:', `${apiBaseUrl}/users`);
        
        // Parallel fetching for users and berkas validations
        const [usersRes, berkasRes] = await Promise.all([
          fetch(`${apiBaseUrl}/users`, {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
              'Cache-Control': 'no-cache, no-store, must-revalidate',
              'Pragma': 'no-cache',
              'ngrok-skip-browser-warning': '69420',
              ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            }
          }),
          fetch(`${apiBaseUrl}/berkas/all-berkas`, {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
              'Cache-Control': 'no-cache, no-store, must-revalidate',
              'Pragma': 'no-cache',
              'ngrok-skip-browser-warning': '69420',
              ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            }
          }).catch(err => {
            console.error('Error fetching berkas in parallel:', err);
            return null;
          })
        ]);

        if (usersRes.status === 401 || (berkasRes && berkasRes.status === 401)) {
          if (token === 'mock-token-local') {
             console.warn('Using mock token, ignoring 401 from server.');
             setApplicants([]);
             return;
          }
          console.warn('Unauthorized (401) token in dashboard fetch. Logging out...');
          handleLogout();
          return;
        }

        if (!usersRes.ok) {
          throw new Error(`HTTP error fetching users! Status: ${usersRes.status}`);
        }

        const data = await usersRes.json();
        console.log('Successfully fetched users payload:', data);

        let berkasList = [];
        if (berkasRes && berkasRes.ok) {
          try {
            const berkasData = await berkasRes.json();
            if (Array.isArray(berkasData)) {
              berkasList = berkasData;
            } else if (berkasData && typeof berkasData === 'object') {
              const foundArray = Object.values(berkasData).find(val => Array.isArray(val));
              if (foundArray) berkasList = foundArray;
            }
          } catch (e) {
            console.error('Failed parsing berkas data:', e);
          }
        }
        
        // Auto-discover the array inside the response body
        let usersList = [];
        if (Array.isArray(data)) {
          usersList = data;
        } else if (data && typeof data === 'object') {
          const foundArray = Object.values(data).find(val => Array.isArray(val));
          if (foundArray) {
            usersList = foundArray;
          }
        }

        console.log('Extracted users list for rendering:', usersList);

        const studentList = usersList.filter(u => {
          if (u.role === 'admin' || u.role === 'Super Admin') return false;
          if (u.email && u.email.toLowerCase().includes('admin')) return false;
          if (u.name && u.name.toLowerCase() === 'admin') return false;
          if (u.username && u.username.toLowerCase() === 'admin') return false;
          return u.name || u.nama || u.fullName || u.fullname || u.nama_lengkap || u.namaLengkap || u.nisn || u.nis || u._id || u.idUser || u.email;
        });

        console.log('Filtered student list for rendering:', studentList);

        const formattedApplicants = mapStudentList(studentList, berkasList);

        console.log('Successfully mapped applicants state:', formattedApplicants);
        setApplicants(formattedApplicants);
      } catch (err) {
        console.error('Error fetching/mapping users from API:', err);
        setApplicants([]);
      }
    };

    fetchUsers();
  }, [isLoggedIn]);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const [userProfile, setUserProfile] = useState(() => {
    try {
      const storedUser = localStorage.getItem('adminUser');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        return {
          name: parsed.name || parsed.username || 'Sarah Adeline',
          email: parsed.email || 'sarah.admin@smk.sch.id',
          role: parsed.role || 'Super Admin',
          phone: parsed.phone || '+62 812-3456-7890',
          avatar: parsed.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
        };
      }
    } catch (e) {
      console.error('Error parsing adminUser:', e);
    }
    return {
      name: 'Sarah Adeline',
      email: 'sarah.admin@smk.sch.id',
      role: 'Super Admin',
      phone: '+62 812-3456-7890',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    };
  });

  const handleTabChange = (tab) => {
    if (tab === 'logout') {
      setShowLogoutModal(true);
    } else {
      setActiveTab(tab);
    }
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    setIsLoggedIn(false);
    sessionStorage.removeItem('isLoggedIn');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('activeTab');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  };

  if (!isLoggedIn) {
     return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <LanguageProvider>
      <DashboardContent 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        handleTabChange={handleTabChange}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        setShowLogoutModal={setShowLogoutModal}
        showLogoutModal={showLogoutModal}
        handleLogout={handleLogout}
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        applicants={applicants}
        setApplicants={setApplicants}
      />
    </LanguageProvider>
  );
};

export default Dashboard;
