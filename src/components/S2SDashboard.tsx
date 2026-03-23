import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface S2SDashboardProps {
  onLogout: () => void;
}

// Mock data for demonstration
const upcomingSessions = [
  {
    id: 1,
    hostSurgeon: 'Sarah Johnson',
    specialty: 'Knee Reconstruction',
    date: '2026-04-15',
    time: '10:00 AM',
    location: 'Virtual Session',
    status: 'confirmed'
  },
  {
    id: 2,
    hostSurgeon: 'Michael Chen',
    specialty: 'Hip Replacement',
    date: '2026-04-22',
    time: '2:00 PM',
    location: 'Boston Medical Center',
    status: 'pending'
  }
];

const availableHosts = [
  {
    id: 1,
    name: 'Jennifer Williams',
    specialty: 'Spine Surgery',
    experience: '15+ years',
    location: 'Chicago, IL',
    rating: 4.9,
    nextAvailable: '2026-04-18'
  },
  {
    id: 2,
    name: 'Robert Martinez',
    specialty: 'Shoulder & Elbow',
    experience: '12+ years',
    location: 'Los Angeles, CA',
    rating: 4.8,
    nextAvailable: '2026-04-20'
  },
  {
    id: 3,
    name: 'Amanda Foster',
    specialty: 'Trauma Surgery',
    experience: '18+ years',
    location: 'New York, NY',
    rating: 4.9,
    nextAvailable: '2026-04-25'
  }
];

export function S2SDashboard({ onLogout }: S2SDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'sessions' | 'hosts' | 'resources'>('overview');

  const renderHeader = () => (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SC</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
              Surgeon Connect Portal Dashboard
            </h1>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-600">
            Welcome, <span className="font-semibold">Harrison Bosco</span>
          </div>
          <Button 
            onClick={onLogout}
            variant="outline"
            className="text-sm"
          >
            Logout
          </Button>
        </div>
      </div>
      
      {/* Navigation Tabs */}
      <div className="mt-4 flex space-x-8">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'sessions', label: 'My Sessions' },
          { id: 'hosts', label: 'Available Hosts' },
          { id: 'resources', label: 'Resources' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            style={{ fontFamily: 'Noto Sans, sans-serif' }}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">8</div>
            <p className="text-xs text-gray-500">+2 this month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">2</div>
            <p className="text-xs text-gray-500">Next: Apr 15, 2026</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Completed Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">6</div>
            <p className="text-xs text-gray-500">Average rating: 4.8</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{session.hostSurgeon}</h4>
                  <Badge variant={session.status === 'confirmed' ? 'default' : 'secondary'}>
                    {session.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-1">{session.specialty}</p>
                <p className="text-sm text-gray-500">{session.date} at {session.time}</p>
                <p className="text-sm text-gray-500">{session.location}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => setActiveTab('hosts')}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Request New Session
            </Button>
            
            <Button className="w-full justify-start" variant="outline">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v9a1 1 0 01-1 1H5a1 1 0 01-1-1V8a1 1 0 011-1h3z" />
              </svg>
              View Session History
            </Button>
            
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => setActiveTab('resources')}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Access Resources
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderSessions = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">My Sessions</h2>
        <Button onClick={() => setActiveTab('hosts')}>
          Request New Session
        </Button>
      </div>
      
      <div className="space-y-4">
        {upcomingSessions.map((session) => (
          <Card key={session.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-semibold text-gray-900">{session.hostSurgeon}</h3>
                    <Badge variant={session.status === 'confirmed' ? 'default' : 'secondary'}>
                      {session.status}
                    </Badge>
                  </div>
                  <p className="text-gray-600">{session.specialty}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>📅 {session.date} at {session.time}</span>
                    <span>📍 {session.location}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  {session.status === 'pending' && (
                    <Button variant="outline" size="sm">Cancel</Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderHosts = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Available Host Surgeons</h2>
        <div className="flex space-x-2">
          <select className="px-3 py-2 border border-gray-300 rounded-md text-sm">
            <option>All Specialties</option>
            <option>Knee Surgery</option>
            <option>Hip Surgery</option>
            <option>Spine Surgery</option>
            <option>Shoulder & Elbow</option>
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {availableHosts.map((host) => (
          <Card key={host.id}>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{host.name}</h3>
                  <p className="text-blue-600">{host.specialty}</p>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <span className="w-20">Experience:</span>
                    <span>{host.experience}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-20">Location:</span>
                    <span>{host.location}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-20">Rating:</span>
                    <span className="flex items-center">
                      ⭐ {host.rating}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-20">Available:</span>
                    <span>{host.nextAvailable}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1">
                    Request Session
                  </Button>
                  <Button variant="outline" size="sm">
                    View Profile
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Educational Resources</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Surgical Videos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Access our library of surgical procedure videos and techniques.
            </p>
            <Button variant="outline" className="w-full">Browse Videos</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Product Guides
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Download surgical technique guides and product brochures.
            </p>
            <Button variant="outline" className="w-full">View Guides</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Training Modules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Complete online training modules and earn certifications.
            </p>
            <Button variant="outline" className="w-full">Start Learning</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'sessions':
        return renderSessions();
      case 'hosts':
        return renderHosts();
      case 'resources':
        return renderResources();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderHeader()}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </main>
    </div>
  );
}