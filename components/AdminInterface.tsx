import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  Home, 
  Users, 
  FileText, 
  Send, 
  BookOpen, 
  Settings, 
  LogOut,
  MapPin,
  Clock,
  AlertTriangle,
  TrendingUp,
  Shield,
  Edit,
  UserPlus,
  Upload,
  MessageSquare,
  Phone,
  UserCheck,
  UserX,
  Eye,
  CheckCircle,
  XCircle,
  UserCog,
  Lock,
  Unlock,
  Trash2
} from 'lucide-react';
import { MapComponent } from './MapComponent';

interface AdminInterfaceProps {
  user: import('../App').User;
  onLogout: () => void;
}

export function AdminInterface({ user, onLogout }: AdminInterfaceProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState<number | null>(null);

  const mockStats = {
    totalUsers: 12547,
    activeAlerts: 8,
    techAdmins: 45,
    reportsToday: 23,
    pendingApprovals: 12
  };

  const mockPendingUsers = [
    { 
      id: 101, 
      name: 'Abel Tesfaye', 
      phone: '+251 911 234 567', 
      location: 'Addis Ababa, Zone 4', 
      requestedRole: 'citizen',
      registrationDate: '2 hours ago',
      documents: ['National ID', 'Address Verification'],
      reason: 'Want to receive disaster alerts and report hazards in my area',
      language: 'am',
      verificationStatus: 'pending',
      riskScore: 0.1
    },
    { 
      id: 102, 
      name: 'Sara Mengiste', 
      phone: '+251 922 345 678', 
      location: 'Hawassa, SNNPR', 
      requestedRole: 'tech-admin',
      registrationDate: '4 hours ago',
      documents: ['National ID', 'Professional Certificate', 'Work Experience'],
      reason: 'Civil engineer with 5 years experience in disaster response. Want to help verify field reports.'
    },
    { 
      id: 103, 
      name: 'Dawit Kebede', 
      phone: '+251 933 456 789', 
      location: 'Mekelle, Tigray', 
      requestedRole: 'citizen',
      registrationDate: '6 hours ago',
      documents: ['National ID'],
      reason: 'Farmer who wants to stay informed about weather-related disasters'
    },
    { 
      id: 104, 
      name: 'Hanan Ahmed', 
      phone: '+251 944 567 890', 
      location: 'Dire Dawa', 
      requestedRole: 'tech-admin',
      registrationDate: '1 day ago',
      documents: ['National ID', 'Emergency Response Training Certificate'],
      reason: 'Emergency responder with Red Cross Ethiopia. Seeking technical admin role.'
    }
  ];

  const mockUsers = [
    { 
      id: 1, 
      name: 'Citizen #1234', 
      phone: '+251 911 xxx xxx', 
      location: 'Addis Ababa', 
      status: 'active', 
      role: 'citizen',
      permissions: ['receive_alerts', 'submit_reports', 'access_learning'],
      joinDate: '2 months ago',
      lastActive: '1 hour ago'
    },
    { 
      id: 2, 
      name: 'TechAdmin_001', 
      phone: '+251 922 xxx xxx', 
      location: 'Addis Ababa Zone 3', 
      status: 'active', 
      role: 'tech-admin',
      permissions: ['receive_alerts', 'submit_reports', 'verify_reports', 'field_assessment'],
      joinDate: '3 months ago',
      lastActive: '30 minutes ago'
    },
    { 
      id: 3, 
      name: 'Citizen #5678', 
      phone: '+251 933 xxx xxx', 
      location: 'Hawassa', 
      status: 'suspended', 
      role: 'citizen',
      permissions: [],
      joinDate: '1 month ago',
      lastActive: '2 weeks ago'
    },
    { 
      id: 4, 
      name: 'TechAdmin_002', 
      phone: '+251 944 xxx xxx', 
      location: 'Jimma', 
      status: 'active', 
      role: 'tech-admin',
      permissions: ['receive_alerts', 'submit_reports', 'verify_reports', 'field_assessment'],
      joinDate: '4 months ago',
      lastActive: '2 hours ago'
    }
  ];

  const mockReports: Array<{
    id: number;
    type: string;
    location: string;
    severity: "high" | "medium" | "low";
    status: string;
    reporter: string;
    verifiedBy: string | null;
    time: string;
  }> = [
    {
      id: 1,
      type: 'Flood Warning',
      location: 'Addis Ababa, Zone 3',
      severity: 'high',
      status: 'verified',
      reporter: 'Citizen #1234',
      verifiedBy: 'TechAdmin_001',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'Landslide Risk',
      location: 'Jimma, Oromia',
      severity: 'medium',
      status: 'pending',
      reporter: 'Citizen #5678',
      verifiedBy: null,
      time: '4 hours ago'
    }
  ];

  const mockLearningContent = [
    { 
      id: 1, 
      title: 'Flood Safety Guide', 
      language: 'English', 
      status: 'published', 
      views: 1234,
      type: 'video',
      duration: '5 min',
      category: 'flood',
      rating: 4.8,
      lastUpdated: '2 days ago',
      tags: ['flood', 'safety', 'emergency']
    },
    { 
      id: 2, 
      title: 'የጎርፍ ደህንነት መመሪያ', 
      language: 'Amharic', 
      status: 'published', 
      views: 2156,
      type: 'video',
      duration: '5 min',
      category: 'flood',
      rating: 4.9,
      lastUpdated: '1 week ago',
      tags: ['flood', 'safety', 'amharic']
    },
    { 
      id: 3, 
      title: 'Earthquake Preparedness', 
      language: 'English', 
      status: 'draft', 
      views: 0,
      type: 'article',
      duration: '3 min',
      category: 'earthquake',
      rating: 0,
      lastUpdated: '3 days ago',
      tags: ['earthquake', 'preparedness']
    },
    { 
      id: 4, 
      title: 'Fire Safety Basics', 
      language: 'English', 
      status: 'published', 
      views: 856,
      type: 'video',
      duration: '4 min',
      category: 'fire',
      rating: 4.6,
      lastUpdated: '5 days ago',
      tags: ['fire', 'safety', 'prevention']
    },
    { 
      id: 5, 
      title: 'Emergency Kit Checklist', 
      language: 'English', 
      status: 'published', 
      views: 1890,
      type: 'checklist',
      duration: '2 min',
      category: 'preparedness',
      rating: 4.7,
      lastUpdated: '1 week ago',
      tags: ['emergency', 'kit', 'preparedness']
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'suspended': return 'bg-red-100 text-red-800 border-red-200';
      case 'inactive': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'tech-admin': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'citizen': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'admin': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleApproveUser = (userId: number, approved: boolean) => {
    console.log(`${approved ? 'Approved' : 'Rejected'} user ${userId}`);
    // Here you would typically update the backend
  };

  const handleUserStatusChange = (userId: number, newStatus: string) => {
    console.log(`Changed user ${userId} status to ${newStatus}`);
    // Here you would typically update the backend
  };

  const handleRoleChange = (userId: number, newRole: string) => {
    console.log(`Changed user ${userId} role to ${newRole}`);
    // Here you would typically update the backend
  };

  // Content actions (placeholders for backend integration)
  const handlePreview = (contentId: number) => {
    alert('Preview content ' + contentId)
  }

  const handleEdit = (contentId: number) => {
    alert('Open editor for content ' + contentId)
  }

  const handleUpdate = (contentId: number) => {
    alert('Update content ' + contentId)
  }

  const handlePublish = (contentId: number) => {
    alert('Publish content ' + contentId)
  }

  const handleDelete = (contentId: number) => {
    if (confirm('Delete content?')) {
      alert('Deleted ' + contentId)
    }
  }

  const handleSaveDraft = () => {
    alert('Saved as draft (demo)')
  }

  const handleSendAlertNow = () => {
    alert('Alert sent (demo)')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center mr-3">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Negarit</h1>
                <span className="text-xs text-gray-500">Main Admin - {user.name}</span>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onLogout}
              className="text-gray-600 hover:text-gray-900"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Navigation */}
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="approvals" className="flex items-center gap-2 relative">
              <UserCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Approvals</span>
              {mockPendingUsers.length > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-red-500 text-white min-w-[20px] h-5 rounded-full text-xs flex items-center justify-center">
                  {mockPendingUsers.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Reports</span>
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Alerts</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Learning</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard">
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Total Users</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-600">{mockStats.totalUsers.toLocaleString()}</div>
                    <div className="flex items-center text-sm text-green-600">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      +5.2% this month
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Pending Approvals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-orange-600">{mockStats.pendingApprovals}</div>
                    <p className="text-sm text-gray-600">Need review</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Active Alerts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-red-600">{mockStats.activeAlerts}</div>
                    <p className="text-sm text-gray-600">Across all regions</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Tech Admins</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-yellow-600">{mockStats.techAdmins}</div>
                    <p className="text-sm text-gray-600">Field operatives</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Today's Reports</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600">{mockStats.reportsToday}</div>
                    <p className="text-sm text-gray-600">Citizen submissions</p>
                  </CardContent>
                </Card>
              </div>

              {/* Risk Zone Map */}
              <MapComponent 
                alerts={mockReports.map(report => ({
                  id: report.id,
                  type: report.type,
                  severity: report.severity,
                  location: report.location,
                  coordinates: { lat: 9.0192, lng: 38.7525 }, // Mock coordinates
                  time: report.time
                }))}
                onAlertClick={(alert) => console.log('Alert clicked:', alert)}
                onZoneClick={(zone) => console.log('Zone clicked:', zone)}
              />

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Reports</CardTitle>
                    <CardDescription>Latest citizen and tech admin reports</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockReports.slice(0, 3).map((report) => (
                        <div key={report.id} className="border rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium">{report.type}</h4>
                            <Badge className={getSeverityColor(report.severity)}>
                              {report.severity.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{report.location}</p>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="w-3 h-3 mr-1" />
                            {report.time}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>AI Predictions</CardTitle>
                    <CardDescription>Machine learning risk assessments</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="border rounded-lg p-3 bg-yellow-50 border-yellow-200">
                        <div className="flex items-center mb-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2" />
                          <h4 className="font-medium">Flood Risk - Addis Ababa</h4>
                        </div>
                        <p className="text-sm text-gray-600">85% probability of flooding in next 48 hours</p>
                      </div>
                      <div className="border rounded-lg p-3 bg-red-50 border-red-200">
                        <div className="flex items-center mb-2">
                          <AlertTriangle className="w-4 h-4 text-red-600 mr-2" />
                          <h4 className="font-medium">Landslide Risk - Jimma</h4>
                        </div>
                        <p className="text-sm text-gray-600">High soil saturation detected</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* User Approvals Tab */}
          <TabsContent value="approvals">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pending User Approvals</CardTitle>
                  <CardDescription>Review and approve new user registrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {mockPendingUsers.map((user) => (
                      <div key={user.id} className="border rounded-lg p-6 bg-yellow-50 border-yellow-200">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-medium text-lg">{user.name}</h3>
                            <p className="text-sm text-gray-600">{user.phone}</p>
                            <p className="text-sm text-gray-600">{user.location}</p>
                            <p className="text-xs text-gray-500 mt-1">Registered: {user.registrationDate}</p>
                          </div>
                          <Badge className={getRoleColor(user.requestedRole)}>
                            Requested: {user.requestedRole.replace('-', ' ')}
                          </Badge>
                        </div>

                        <div className="mb-4">
                          <h4 className="font-medium mb-2">Reason for Registration:</h4>
                          <p className="text-sm text-gray-700 bg-white p-3 rounded border">{user.reason}</p>
                        </div>

                        <div className="mb-4">
                          <h4 className="font-medium mb-2">Submitted Documents:</h4>
                          <div className="flex gap-2 mb-3">
                            {user.documents.map((doc, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {doc}
                              </Badge>
                            ))}
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Language:</span>
                              <span className="ml-2 font-medium">
                                {user.language === 'am' ? '🇪🇹 አማርኛ' : 
                                 user.language === 'or' ? '🇪🇹 Oromo' : 
                                 user.language === 'ti' ? '🇪🇹 Tigrinya' : '🇬🇧 English'}
                              </span>
                            </div>
                            <div>
                              <span className="text-gray-600">Risk Score:</span>
                              <span className={`ml-2 font-medium ${user.riskScore < 0.3 ? 'text-green-600' : 
                                                                    user.riskScore < 0.7 ? 'text-yellow-600' : 'text-red-600'}`}>
                                {(user.riskScore * 100).toFixed(0)}%
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <Button 
                            size="sm" 
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApproveUser(user.id, true)}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleApproveUser(user.id, false)}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            View Documents
                          </Button>
                          <Button size="sm" variant="outline">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Request More Info
                          </Button>
                        </div>
                      </div>
                    ))}

                    {mockPendingUsers.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <UserCheck className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>No pending approvals</p>
                        <p className="text-sm">All user registrations are up to date</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* User Management Tab */}
          <TabsContent value="users">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>User Management</CardTitle>
                      <CardDescription>Manage user permissions, roles, and account status</CardDescription>
                    </div>
                    <Button>
                      <UserPlus className="w-4 h-4 mr-2" />
                      Add Tech Admin
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 flex gap-4">
                    <Input placeholder="Search users..." className="max-w-sm" />
                    <select className="p-2 border rounded-md">
                      <option value="">All Roles</option>
                      <option value="citizen">Citizens</option>
                      <option value="tech-admin">Tech Admins</option>
                    </select>
                    <select className="p-2 border rounded-md">
                      <option value="">All Status</option>
                      <option value="active">Active</option>
                      <option value="suspended">Suspended</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    {mockUsers.map((user) => (
                      <div key={user.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-medium">{user.name}</h3>
                            <p className="text-sm text-gray-600">{user.phone}</p>
                            <p className="text-sm text-gray-600">{user.location}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                              <span>Joined: {user.joinDate}</span>
                              <span>Last active: {user.lastActive}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getRoleColor(user.role)}>
                              {user.role.replace('-', ' ')}
                            </Badge>
                            <Badge className={getStatusColor(user.status)}>
                              {user.status}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <h4 className="text-sm font-medium mb-1">Permissions:</h4>
                          <div className="flex flex-wrap gap-1">
                            {user.permissions.length > 0 ? (
                              user.permissions.map((permission) => (
                                <Badge key={permission} variant="outline" className="text-xs">
                                  {permission.replace('_', ' ')}
                                </Badge>
                              ))
                            ) : (
                              <span className="text-xs text-gray-500 italic">No permissions assigned</span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setSelectedUser(selectedUser === user.id ? null : user.id)}
                          >
                            <UserCog className="w-4 h-4 mr-1" />
                            Manage Permissions
                          </Button>
                          
                          {user.role === 'citizen' && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleRoleChange(user.id, 'tech-admin')}
                            >
                              <Shield className="w-4 h-4 mr-1" />
                              Promote to Tech Admin
                            </Button>
                          )}
                          
                          {user.status === 'active' ? (
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="text-red-600 border-red-200"
                              onClick={() => handleUserStatusChange(user.id, 'suspended')}
                            >
                              <Lock className="w-4 h-4 mr-1" />
                              Suspend
                            </Button>
                          ) : (
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="text-green-600 border-green-200"
                              onClick={() => handleUserStatusChange(user.id, 'active')}
                            >
                              <Unlock className="w-4 h-4 mr-1" />
                              Reactivate
                            </Button>
                          )}
                          
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            View History
                          </Button>
                        </div>

                        {selectedUser === user.id && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg border-t">
                            <h4 className="font-medium mb-3">Permission Management</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              {['receive_alerts', 'submit_reports', 'access_learning', 'verify_reports', 'field_assessment', 'manage_users'].map((permission) => (
                                <label key={permission} className="flex items-center text-sm">
                                  <input 
                                    type="checkbox" 
                                    className="mr-2" 
                                    defaultChecked={user.permissions.includes(permission)}
                                  />
                                  {permission.replace('_', ' ')}
                                </label>
                              ))}
                            </div>
                            <div className="flex gap-2 mt-4">
                              <Button size="sm">Save Changes</Button>
                              <Button size="sm" variant="outline" onClick={() => setSelectedUser(null)}>
                                Cancel
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>All Reports</CardTitle>
                <CardDescription>View and manage all hazard reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockReports.map((report) => (
                    <div key={report.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium">Report #{report.id} - {report.type}</h3>
                          <p className="text-sm text-gray-600">{report.location}</p>
                        </div>
                        <div className="flex gap-2">
                          <Badge className={getSeverityColor(report.severity)}>
                            {report.severity.toUpperCase()}
                          </Badge>
                          <Badge className={getStatusColor(report.status)}>
                            {report.status.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Reporter:</span>
                          <div>{report.reporter}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Verified By:</span>
                          <div>{report.verifiedBy || 'Pending'}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Time:</span>
                          <div>{report.time}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Status:</span>
                          <div>{report.status}</div>
                        </div>
                      </div>
                      
                      <div className="mt-3 flex gap-2">
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          Generate Summary
                        </Button>
                        {report.status === 'verified' && (
                          <Button size="sm" className="bg-red-600 hover:bg-red-700">
                            Send Alert
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Manual Alerts Tab */}
          <TabsContent value="alerts">
            <Card>
              <CardHeader>
                <CardTitle>Send Manual Alerts</CardTitle>
                <CardDescription>Trigger SMS and voice alerts to citizens</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Alert Type</label>
                  <select className="w-full p-2 border rounded-md">
                    <option value="">Select alert type</option>
                    <option value="flood">Flood Warning</option>
                    <option value="earthquake">Earthquake Alert</option>
                    <option value="landslide">Landslide Warning</option>
                    <option value="drought">Drought Alert</option>
                    <option value="general">General Emergency</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Target Areas</label>
                  <Input placeholder="Select regions, zones, or specific areas" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Severity Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="outline" className="text-green-600 border-green-200">
                      Low
                    </Button>
                    <Button variant="outline" className="text-yellow-600 border-yellow-200">
                      Medium
                    </Button>
                    <Button variant="outline" className="text-red-600 border-red-200">
                      High
                    </Button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Alert Message</label>
                  <Textarea placeholder="Enter the alert message (will be translated automatically)" rows={4} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Delivery Methods</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" defaultChecked />
                      SMS (Text Message)
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" defaultChecked />
                      Voice Call
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" defaultChecked />
                      App Notification
                    </label>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1 bg-red-600 hover:bg-red-700">
                    <Send className="w-4 h-4 mr-2" />
                    Send Alert Now
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Schedule for Later
                  </Button>
                </div>
                
                <div className="mt-6 space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium mb-3">Alert Preview</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-white rounded border">
                        <div className="flex items-center mb-2">
                          <MessageSquare className="w-4 h-4 mr-2 text-blue-600" />
                          <span className="font-medium text-sm">SMS Preview</span>
                        </div>
                        <p className="text-sm text-gray-700">
                          🚨 NEGARIT ALERT: [Alert Type] detected in [Location]. 
                          Severity: [Level]. Take immediate action. Stay safe. 
                          Reply STOP to unsubscribe.
                        </p>
                      </div>
                      <div className="p-3 bg-white rounded border">
                        <div className="flex items-center mb-2">
                          <Phone className="w-4 h-4 mr-2 text-green-600" />
                          <span className="font-medium text-sm">Voice Call Preview</span>
                        </div>
                        <p className="text-sm text-gray-700">
                          "This is an emergency alert from Negarit. [Alert details]. 
                          Please take immediate action. This message will repeat once."
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-medium mb-2 text-blue-800">Delivery Estimate</h3>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">2,847</div>
                        <p className="text-blue-700">SMS Recipients</p>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">1,234</div>
                        <p className="text-blue-700">Voice Calls</p>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">~5 min</div>
                        <p className="text-blue-700">Delivery Time</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Learning Content Tab */}
          <TabsContent value="content">
            <div className="space-y-6">
              {/* Content Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">{mockLearningContent.length}</div>
                    <p className="text-sm text-gray-600">Total Content</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {mockLearningContent.filter(c => c.status === 'published').length}
                    </div>
                    <p className="text-sm text-gray-600">Published</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-600">
                      {mockLearningContent.filter(c => c.status === 'draft').length}
                    </div>
                    <p className="text-sm text-gray-600">Drafts</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {mockLearningContent.reduce((sum, c) => sum + c.views, 0).toLocaleString()}
                    </div>
                    <p className="text-sm text-gray-600">Total Views</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Learning Content Management</CardTitle>
                      <CardDescription>Upload and manage disaster preparedness content</CardDescription>
                    </div>
                    <Button onClick={() => setActiveTab('content')}>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Content
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Content Filters */}
                  <div className="mb-6 flex flex-wrap gap-4">
                    <select className="p-2 border rounded-md">
                      <option value="">All Categories</option>
                      <option value="flood">Flood</option>
                      <option value="earthquake">Earthquake</option>
                      <option value="fire">Fire</option>
                      <option value="preparedness">Preparedness</option>
                    </select>
                    <select className="p-2 border rounded-md">
                      <option value="">All Languages</option>
                      <option value="en">English</option>
                      <option value="am">Amharic</option>
                      <option value="or">Oromo</option>
                      <option value="ti">Tigrinya</option>
                    </select>
                    <select className="p-2 border rounded-md">
                      <option value="">All Types</option>
                      <option value="video">Video</option>
                      <option value="article">Article</option>
                      <option value="checklist">Checklist</option>
                    </select>
                    <select className="p-2 border rounded-md">
                      <option value="">All Status</option>
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div className="space-y-4">
                    {mockLearningContent.map((content) => (
                      <div key={content.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-medium">{content.title}</h3>
                              <Badge variant="outline" className="text-xs">
                                {content.type}
                              </Badge>
                              <Badge className={content.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                                {content.status}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                              <div>
                                <span className="font-medium">Language:</span> {content.language}
                              </div>
                              <div>
                                <span className="font-medium">Category:</span> {content.category}
                              </div>
                              <div>
                                <span className="font-medium">Duration:</span> {content.duration}
                              </div>
                              <div>
                                <span className="font-medium">Views:</span> {content.views.toLocaleString()}
                              </div>
                            </div>
                            <div className="mt-2">
                              <span className="font-medium text-sm">Tags:</span>
                              <div className="flex gap-1 mt-1">
                                {content.tags.map((tag, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handlePreview(content.id)}>
                            <Eye className="w-4 h-4 mr-1" />
                            Preview
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleEdit(content.id)}>
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleUpdate(content.id)}>
                            <Upload className="w-4 h-4 mr-1" />
                            Update
                          </Button>
                          {content.status === 'draft' && (
                            <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handlePublish(content.id)}>
                              <Send className="w-4 h-4 mr-1" />
                              Publish
                            </Button>
                          )}
                          <Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => handleDelete(content.id)}>
                            <Trash2 className="w-4 h-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Upload New Content</CardTitle>
                  <CardDescription>Add new learning materials for citizens</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Content Title</label>
                    <Input placeholder="Enter content title" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Language</label>
                    <select className="w-full p-2 border rounded-md">
                      <option value="en">English</option>
                      <option value="am">Amharic</option>
                      <option value="or">Oromo</option>
                      <option value="ti">Tigrinya</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Content Type</label>
                    <select className="w-full p-2 border rounded-md">
                      <option value="video">Video</option>
                      <option value="audio">Audio</option>
                      <option value="document">Document</option>
                      <option value="infographic">Infographic</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <Textarea placeholder="Brief description of the content" rows={3} />
                  </div>
                  
                  <div>
                    <input id="upload-file-input" type="file" className="hidden" onChange={(e) => console.log('Selected file', e.target.files && e.target.files[0])} />
                    <label htmlFor="upload-file-input" className="w-full block">
                      <Button className="w-full" asChild>
                        <span>
                          <Upload className="w-4 h-4 mr-2" />
                          Choose File to Upload
                        </span>
                      </Button>
                    </label>
                  </div>
                  
                    <div className="flex gap-2">
                    <Button className="flex-1" onClick={handleSaveDraft}>Save as Draft</Button>
                    <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={() => handlePublish(0)}>Publish Now</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Main Admin Settings</CardTitle>
                <CardDescription>Manage platform-wide settings and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Platform Name</label>
                  <Input value="Negarit Disaster Management Platform" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Emergency Contact Number</label>
                  <Input placeholder="+251 xxx xxx xxx" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Default Language</label>
                  <select className="w-full p-2 border rounded-md">
                    <option value="en">English</option>
                    <option value="am">Amharic</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">System Notifications</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" defaultChecked />
                      Daily summary reports
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" defaultChecked />
                      High-priority alert notifications
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      Weekly analytics reports
                    </label>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Auto-Alert Thresholds</label>
                  <div className="space-y-2">
                    <div>
                      <label className="text-sm">High Risk (Auto-alert citizens):</label>
                      <Input type="number" placeholder="85" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm">Medium Risk (Notify tech admins):</label>
                      <Input type="number" placeholder="60" className="mt-1" />
                    </div>
                  </div>
                </div>
                
                <Button className="w-full">Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}