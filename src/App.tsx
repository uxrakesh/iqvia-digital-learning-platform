import React, { useState } from 'react';
import { Toaster } from './components/ui/sonner';
import { LandingPage } from './components/LandingPage';
import { LoginForm } from './components/LoginForm';
import { RequestingSurgeonEnrollment } from './components/RequestingSurgeonEnrollment';
import { S2SForm } from './components/S2SForm';
import { MyProfile } from './components/MyProfile';
import { SearchHostSurgeons } from './components/SearchHostSurgeons';
import { SearchResults } from './components/SearchResults';
import ExistingRequestsWithModal from './components/ExistingRequestsWithModal';
import HostAppointments from './components/HostAppointments';
import AdminVisitations from './components/AdminVisitations';
import ProfileManagement from './components/ProfileManagement';
import HostSurgeonProfiles from './components/HostSurgeonProfiles';
import HsAvailability from './components/HsAvailability';
import EventReports from './components/EventReports';
import SalesRepAppointments from './components/SalesRepAppointments';
import SalesRepViewRequests from './components/SalesRepViewRequests';
import AdminVisitationStatus from './components/AdminVisitationStatus';
import SiteDetails from './components/SiteDetails';
import { ProductBrochures } from './components/ProductBrochures';
import { CourseCalendar } from './components/CourseCalendar';
import { IQVIANetworkLogin } from './components/IQVIANetworkLogin';
import { EventDashboard } from './components/EventDashboard';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { S2SNavbar } from './components/S2SNavbar';
import bgImage from "figma:asset/adda46eaaf4b6347fc2cfc780002cc22ad2b4896.png";

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'enrollment' | 'form' | 'profile' | 'event-dashboard' | 'search' | 'results' | 'existing' | 'host-appointments' | 'admin-visitations' | 'admin-visitation-status' | 'profile-management' | 'host-surgeon-profiles' | 'hs-availability' | 'event-reports' | 'sales-rep-appointments' | 'sales-rep-view-requests' | 'site-details' | 'product-brochures' | 'course-calendar' | 'iqvia-network'>('landing');

  const nav = (page: typeof currentPage) => () => setCurrentPage(page);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigateToS2S={nav('login')} onNavigateToProductBrochures={nav('product-brochures')} onNavigateToCourseCalendar={nav('course-calendar')} onNavigateToIQVIANetwork={nav('iqvia-network')} />;
      
      case 'login':
        return (
          <div 
            className="min-h-screen flex flex-col"
            style={{ backgroundColor: "#0D0830" }}
          >
            <S2SNavbar onNavigateToHome={nav('landing')} />
            <main className="flex-1 flex items-end md:items-center justify-center px-4 py-4 pb-[122px] md:py-8 relative overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, #0D0830 0%, #140B42 100%)",
                }}
              />
              <div className="w-full h-full flex flex-col items-center justify-end md:justify-center relative z-10">
                <LoginForm 
                  onLoginSuccess={nav('form')}
                  onNavigateToRegistration={nav('enrollment')}
                  onNavigateToHome={nav('landing')}
                  onHostSurgeonLogin={nav('host-appointments')}
                  onAdminLogin={nav('admin-visitations')}
                  onSalesRepLogin={nav('sales-rep-appointments')}
                />
              </div>
            </main>
          </div>
        );
      
      case 'enrollment':
        return (
          <RequestingSurgeonEnrollment 
            onNavigateToLogin={nav('login')}
            onBackToPortal={nav('landing')}
          />
        );

      case 'form':
        return (
          <S2SForm 
            onCancel={nav('landing')}
            onSave={() => {
              console.log('Form saved!');
              setCurrentPage('event-dashboard');
            }}
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
          />
        );

      case 'profile':
        return (
          <MyProfile 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('event-dashboard')}
          />
        );

      case 'event-dashboard':
        return (
          <EventDashboard 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToSurgeonConnect={nav('search')}
          />
        );

      case 'search':
        return (
          <SearchHostSurgeons 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onSearchResults={nav('results')}
            onExistingRequests={nav('existing')}
            onNavigateToHome={nav('event-dashboard')}
          />
        );

      case 'results':
        return (
          <SearchResults 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onBackToSearch={nav('search')}
            onExistingRequests={nav('existing')}
            onNavigateToHome={nav('event-dashboard')}
          />
        );

      case 'existing':
        return (
          <ExistingRequestsWithModal 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onRequestNew={nav('search')}
            onNavigateToHome={nav('event-dashboard')}
          />
        );

      case 'host-appointments':
        return (
          <HostAppointments 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
          />
        );

      case 'admin-visitations':
        return (
          <AdminVisitations 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToProfileManagement={nav('profile-management')}
            onNavigateToHsAvailability={nav('hs-availability')}
            onNavigateToEventReports={nav('event-reports')}
            onNavigateToVisitationStatus={nav('admin-visitation-status')}
            onNavigateToSiteDetails={nav('site-details')}
          />
        );

      case 'admin-visitation-status':
        return (
          <AdminVisitationStatus 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToVisitations={nav('admin-visitations')}
            onNavigateToProfileManagement={nav('profile-management')}
            onNavigateToHsAvailability={nav('hs-availability')}
            onNavigateToEventReports={nav('event-reports')}
            onNavigateToSiteDetails={nav('site-details')}
          />
        );

      case 'profile-management':
        return (
          <ProfileManagement 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToHostSurgeon={nav('host-surgeon-profiles')}
            onNavigateToEventManagement={nav('admin-visitations')}
            onNavigateToHsAvailability={nav('hs-availability')}
            onNavigateToEventReports={nav('event-reports')}
            onNavigateToSiteDetails={nav('site-details')}
          />
        );

      case 'host-surgeon-profiles':
        return (
          <HostSurgeonProfiles 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToRequestingSurgeons={nav('profile-management')}
            onNavigateToEventManagement={nav('admin-visitations')}
            onNavigateToProfileManagement={nav('profile-management')}
            onNavigateToSiteDetails={nav('site-details')}
          />
        );

      case 'hs-availability':
        return (
          <HsAvailability 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToProfileManagement={nav('profile-management')}
            onNavigateToEventManagement={nav('admin-visitations')}
            onNavigateToSiteDetails={nav('site-details')}
            onNavigateToHsAvailability={nav('hs-availability')}
            onNavigateToEventReports={nav('event-reports')}
          />
        );

      case 'event-reports':
        return (
          <EventReports 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToEventManagement={nav('admin-visitations')}
            onNavigateToProfileManagement={nav('profile-management')}
            onNavigateToHsAvailability={nav('hs-availability')}
            onNavigateToSiteDetails={nav('site-details')}
          />
        );

      case 'sales-rep-appointments':
        return (
          <SalesRepAppointments 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToViewRequests={nav('sales-rep-view-requests')}
          />
        );

      case 'sales-rep-view-requests':
        return (
          <SalesRepViewRequests 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToUpcomingVisitations={nav('sales-rep-appointments')}
          />
        );

      case 'site-details':
        return (
          <SiteDetails 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
            onNavigateToEventManagement={nav('admin-visitations')}
            onNavigateToProfileManagement={nav('profile-management')}
            onNavigateToHsAvailability={nav('hs-availability')}
            onNavigateToEventReports={nav('event-reports')}
          />
        );
      
      case 'product-brochures':
        return (
          <ProductBrochures 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
          />
        );
      
      case 'course-calendar':
        return (
          <CourseCalendar 
            onNavigateToProfile={nav('profile')}
            onLogout={nav('landing')}
            onNavigateToHome={nav('landing')}
          />
        );
      
      case 'iqvia-network':
        return (
          <IQVIANetworkLogin 
            onNavigateBack={nav('landing')}
          />
        );
      
      default:
        return <LandingPage onNavigateToS2S={nav('login')} />;
    }
  };

  return (
    <>
      {renderCurrentPage()}
      <Toaster position="top-center" />
    </>
  );
}