import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Clock, 
  User, 
  Shield,
  Activity,
  AlertCircle
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';

export default function AuditTrail() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const auditLogs = [
    {
      id: '1',
      timestamp: '2024-01-15 15:30:22',
      user: 'Dr. Priya Sharma',
      abhaId: 'ABHA-123456789012',
      action: 'FHIR Bundle Upload',
      resource: 'patient_diagnosis_bundle.json',
      status: 'success',
      details: 'Uploaded bundle with 12 resources, dual coding validation passed',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0...'
    },
    {
      id: '2',
      timestamp: '2024-01-15 14:45:15',
      user: 'Dr. Raj Kumar',
      abhaId: 'ABHA-987654321098',
      action: 'Code Mapping Access',
      resource: 'NAMASTE to ICD-11 translation',
      status: 'success',
      details: 'Translated NAM001 to TM2.001 and F48.9',
      ipAddress: '192.168.1.105',
      userAgent: 'Mozilla/5.0...'
    },
    {
      id: '3',
      timestamp: '2024-01-15 13:20:45',
      user: 'System Admin',
      abhaId: 'ADMIN-000000000001',
      action: 'WHO ICD-11 Sync',
      resource: 'ICD-11 API synchronization',
      status: 'warning',
      details: 'Partial sync completed, 5 codes failed validation',
      ipAddress: 'system',
      userAgent: 'System Process'
    },
    {
      id: '4',
      timestamp: '2024-01-15 12:15:30',
      user: 'Dr. Anita Patel',
      abhaId: 'ABHA-456789012345',
      action: 'Patient Data Access',
      resource: 'Patient/patient-12345',
      status: 'success',
      details: 'Accessed patient record for treatment planning',
      ipAddress: '192.168.1.110',
      userAgent: 'Mozilla/5.0...'
    },
    {
      id: '5',
      timestamp: '2024-01-15 11:30:18',
      user: 'Dr. Suresh Reddy',
      abhaId: 'ABHA-789012345678',
      action: 'Consent Verification',
      resource: 'Consent/consent-67890',
      status: 'success',
      details: 'Patient consent verified for data sharing',
      ipAddress: '192.168.1.115',
      userAgent: 'Mozilla/5.0...'
    }
  ];

  const complianceMetrics = [
    { metric: 'Data Access Logs', value: '100%', status: 'compliant' },
    { metric: 'Consent Tracking', value: '98.5%', status: 'compliant' },
    { metric: 'Authentication Events', value: '100%', status: 'compliant' },
    { metric: 'Data Modification Logs', value: '97.2%', status: 'warning' },
    { metric: 'Export/Download Tracking', value: '95.8%', status: 'warning' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-700';
      case 'warning': return 'bg-yellow-100 text-yellow-700';
      case 'error': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <Activity className="h-4 w-4" />;
      case 'warning': return <AlertCircle className="h-4 w-4" />;
      case 'error': return <AlertCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = searchQuery === '' || 
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.resource.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterType === 'all' || log.action.toLowerCase().includes(filterType.toLowerCase());
    
    return matchesSearch && matchesFilter;
  });

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Audit Trail & Compliance</h1>
          <p className="text-gray-600">Monitor system access, data modifications, and regulatory compliance</p>
        </div>

        <Tabs defaultValue="logs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="logs">Audit Logs</TabsTrigger>
            <TabsTrigger value="compliance">Compliance Metrics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="logs" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search Audit Logs
                </CardTitle>
                <CardDescription>Filter and search through system audit logs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1">
                    <Input
                      placeholder="Search by user, action, or resource..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Actions</SelectItem>
                      <SelectItem value="upload">File Uploads</SelectItem>
                      <SelectItem value="access">Data Access</SelectItem>
                      <SelectItem value="mapping">Code Mapping</SelectItem>
                      <SelectItem value="sync">System Sync</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Advanced
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Audit Log Entries */}
            <Card>
              <CardHeader>
                <CardTitle>Audit Log Entries ({filteredLogs.length})</CardTitle>
                <CardDescription>Chronological record of all system activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredLogs.map((log) => (
                    <div key={log.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className={`p-2 rounded-full ${getStatusColor(log.status)}`}>
                            {getStatusIcon(log.status)}
                          </div>
                          
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-gray-900">{log.action}</h3>
                              <Badge className={getStatusColor(log.status)}>{log.status}</Badge>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                <span>{log.user}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{log.timestamp}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Shield className="h-3 w-3" />
                                <span>{log.abhaId}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <FileText className="h-3 w-3" />
                                <span>{log.resource}</span>
                              </div>
                            </div>
                            
                            <p className="text-sm text-gray-700">{log.details}</p>
                          </div>
                        </div>
                        
                        <Button size="sm" variant="outline">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="compliance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* ISO 22600 Compliance */}
              <Card>
                <CardHeader>
                  <CardTitle>ISO 22600 Compliance</CardTitle>
                  <CardDescription>Access control and security compliance metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {complianceMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{metric.metric}</p>
                        <p className="text-sm text-gray-600">Last 30 days</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{metric.value}</p>
                        <Badge 
                          variant={metric.status === 'compliant' ? 'default' : 'secondary'}
                          className={metric.status === 'compliant' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}
                        >
                          {metric.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* India EHR Standards */}
              <Card>
                <CardHeader>
                  <CardTitle>India EHR Standards 2016</CardTitle>
                  <CardDescription>Compliance with national EHR requirements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="font-medium">FHIR R4 API Compliance</span>
                      <Badge className="bg-green-100 text-green-700">100%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="font-medium">SNOMED CT Integration</span>
                      <Badge className="bg-green-100 text-green-700">95%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="font-medium">LOINC Semantics</span>
                      <Badge className="bg-green-100 text-green-700">92%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="font-medium">OAuth 2.0 Authentication</span>
                      <Badge className="bg-green-100 text-green-700">100%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="font-medium">Audit Trail Coverage</span>
                      <Badge className="bg-green-100 text-green-700">98%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Consent Management */}
            <Card>
              <CardHeader>
                <CardTitle>Consent & Privacy Management</CardTitle>
                <CardDescription>Patient consent tracking and data privacy compliance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-blue-600">1,247</div>
                    <p className="text-sm text-gray-600">Active Consents</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600">98.5%</div>
                    <p className="text-sm text-gray-600">Consent Compliance</p>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-600">24</div>
                    <p className="text-sm text-gray-600">Data Requests</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Generate Reports */}
              <Card>
                <CardHeader>
                  <CardTitle>Generate Compliance Reports</CardTitle>
                  <CardDescription>Create detailed compliance and audit reports</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    ISO 22600 Compliance Report
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    India EHR Standards Report
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Audit Trail Summary
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Consent Management Report
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Security Incident Report
                  </Button>
                </CardContent>
              </Card>

              {/* Report Schedule */}
              <Card>
                <CardHeader>
                  <CardTitle>Scheduled Reports</CardTitle>
                  <CardDescription>Automated compliance reporting schedule</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Weekly Audit Summary</p>
                        <p className="text-sm text-gray-600">Every Monday at 9:00 AM</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Monthly Compliance Report</p>
                        <p className="text-sm text-gray-600">1st of every month</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Quarterly Security Review</p>
                        <p className="text-sm text-gray-600">Every quarter end</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-700">Scheduled</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}