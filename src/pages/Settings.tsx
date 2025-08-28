import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Settings as SettingsIcon, 
  User, 
  Shield, 
  Database, 
  Bell, 
  Key,
  Save,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/contexts/AuthContext';

export default function Settings() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    systemUpdates: true,
    auditAlerts: false,
    complianceReports: true
  });

  const [apiSettings, setApiSettings] = useState({
    whoSyncEnabled: true,
    autoValidation: true,
    bulkProcessing: false,
    rateLimiting: true
  });

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
          <p className="text-gray-600">Configure system preferences, security, and integration settings</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="api">API & Integration</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  User Profile
                </CardTitle>
                <CardDescription>Manage your personal information and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="full-name">Full Name</Label>
                    <Input id="full-name" defaultValue={user?.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue={user?.email} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="abha-id">ABHA ID</Label>
                    <Input id="abha-id" defaultValue={user?.abhaId} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="organization">Organization</Label>
                    <Input id="organization" defaultValue={user?.organization} />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Role & Permissions</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Current Role</p>
                      <p className="text-sm text-gray-600">Your system access level</p>
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {user?.role}
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
                <CardDescription>Manage authentication and security preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Authentication Methods</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Key className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium">ABHA Authentication</p>
                          <p className="text-sm text-gray-600">Primary authentication method</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Shield className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-medium">OAuth 2.0</p>
                          <p className="text-sm text-gray-600">Institutional single sign-on</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Enabled</Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Session Management</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Session Timeout (minutes)</Label>
                      <Input defaultValue="30" type="number" />
                    </div>
                    <div className="space-y-2">
                      <Label>Max Concurrent Sessions</Label>
                      <Input defaultValue="3" type="number" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Update Security Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  API & Integration Settings
                </CardTitle>
                <CardDescription>Configure external API integrations and system behavior</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">WHO ICD-11 Integration</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Automatic Synchronization</p>
                        <p className="text-sm text-gray-600">Sync with WHO ICD-11 API daily</p>
                      </div>
                      <Switch
                        checked={apiSettings.whoSyncEnabled}
                        onCheckedChange={(checked) => setApiSettings({...apiSettings, whoSyncEnabled: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Auto Validation</p>
                        <p className="text-sm text-gray-600">Automatically validate new mappings</p>
                      </div>
                      <Switch
                        checked={apiSettings.autoValidation}
                        onCheckedChange={(checked) => setApiSettings({...apiSettings, autoValidation: checked})}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Processing Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Bulk Processing</p>
                        <p className="text-sm text-gray-600">Enable bulk code translation operations</p>
                      </div>
                      <Switch
                        checked={apiSettings.bulkProcessing}
                        onCheckedChange={(checked) => setApiSettings({...apiSettings, bulkProcessing: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Rate Limiting</p>
                        <p className="text-sm text-gray-600">Apply rate limits to API requests</p>
                      </div>
                      <Switch
                        checked={apiSettings.rateLimiting}
                        onCheckedChange={(checked) => setApiSettings({...apiSettings, rateLimiting: checked})}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-800">API Quota Usage</p>
                      <p className="text-sm text-yellow-700">
                        Current usage: 2,847 / 10,000 requests per day
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save API Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Configure how and when you receive system notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Email Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">System Alerts</p>
                        <p className="text-sm text-gray-600">Critical system events and errors</p>
                      </div>
                      <Switch
                        checked={notifications.emailAlerts}
                        onCheckedChange={(checked) => setNotifications({...notifications, emailAlerts: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">System Updates</p>
                        <p className="text-sm text-gray-600">New features and maintenance notices</p>
                      </div>
                      <Switch
                        checked={notifications.systemUpdates}
                        onCheckedChange={(checked) => setNotifications({...notifications, systemUpdates: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Audit Alerts</p>
                        <p className="text-sm text-gray-600">Security and compliance events</p>
                      </div>
                      <Switch
                        checked={notifications.auditAlerts}
                        onCheckedChange={(checked) => setNotifications({...notifications, auditAlerts: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Compliance Reports</p>
                        <p className="text-sm text-gray-600">Weekly and monthly compliance summaries</p>
                      </div>
                      <Switch
                        checked={notifications.complianceReports}
                        onCheckedChange={(checked) => setNotifications({...notifications, complianceReports: checked})}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save Notification Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <SettingsIcon className="h-5 w-5" />
                  System Configuration
                </CardTitle>
                <CardDescription>Advanced system settings and maintenance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">System Status</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <p className="font-medium">Database Status</p>
                      <p className="text-sm text-green-600">Operational</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="font-medium">API Services</p>
                      <p className="text-sm text-green-600">All Services Running</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="font-medium">Last Backup</p>
                      <p className="text-sm text-gray-600">2 hours ago</p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <p className="font-medium">System Version</p>
                      <p className="text-sm text-gray-600">v2.1.4</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Maintenance Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="justify-start">
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Refresh WHO Data
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Database className="mr-2 h-4 w-4" />
                      Rebuild Search Index
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Shield className="mr-2 h-4 w-4" />
                      Run Security Scan
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <AlertTriangle className="mr-2 h-4 w-4" />
                      Clear Cache
                    </Button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>
                    <Save className="mr-2 h-4 w-4" />
                    Save System Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}