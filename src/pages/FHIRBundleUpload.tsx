import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Download,
  Eye,
  Trash2
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';

export default function FHIRBundleUpload() {
  const [uploadedBundles, setUploadedBundles] = useState([
    {
      id: '1',
      filename: 'patient_diagnosis_bundle.json',
      status: 'validated',
      resources: 12,
      uploadTime: '2024-01-15 14:30:00',
      validation: { errors: 0, warnings: 2, info: 5 }
    },
    {
      id: '2',
      filename: 'encounter_data_bundle.json',
      status: 'processing',
      resources: 8,
      uploadTime: '2024-01-15 15:45:00',
      validation: { errors: 1, warnings: 0, info: 3 }
    }
  ]);

  const [fhirBundle, setFhirBundle] = useState(`{
  "resourceType": "Bundle",
  "id": "example-bundle",
  "type": "collection",
  "entry": [
    {
      "resource": {
        "resourceType": "Patient",
        "id": "patient-example",
        "identifier": [
          {
            "system": "https://ndhm.gov.in/abha",
            "value": "ABHA-123456789012"
          }
        ],
        "name": [
          {
            "family": "Sharma",
            "given": ["Priya"]
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "Condition",
        "id": "condition-example",
        "subject": {
          "reference": "Patient/patient-example"
        },
        "code": {
          "coding": [
            {
              "system": "https://namaste.ayush.gov.in",
              "code": "NAM001",
              "display": "Vata Dosha Imbalance"
            },
            {
              "system": "https://icd.who.int/ct11/2024-01/mms",
              "code": "TM2.001",
              "display": "Traditional Medicine Vata-related disorders"
            },
            {
              "system": "https://icd.who.int/ct11/2024-01/mms",
              "code": "F48.9",
              "display": "Neurotic disorder, unspecified"
            }
          ]
        },
        "clinicalStatus": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
              "code": "active"
            }
          ]
        }
      }
    }
  ]
}`);

  const handleUpload = () => {
    // Simulate upload process
    const newBundle = {
      id: Date.now().toString(),
      filename: 'new_bundle.json',
      status: 'processing',
      resources: 5,
      uploadTime: new Date().toISOString().slice(0, 19).replace('T', ' '),
      validation: { errors: 0, warnings: 0, info: 0 }
    };
    
    setUploadedBundles([newBundle, ...uploadedBundles]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'validated': return 'bg-green-100 text-green-700';
      case 'processing': return 'bg-blue-100 text-blue-700';
      case 'error': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'validated': return <CheckCircle className="h-4 w-4" />;
      case 'processing': return <Upload className="h-4 w-4" />;
      case 'error': return <XCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">FHIR Bundle Upload</h1>
          <p className="text-gray-600">Upload and validate FHIR bundles with dual coding support</p>
        </div>

        <Tabs defaultValue="upload" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upload">Upload Bundle</TabsTrigger>
            <TabsTrigger value="history">Upload History</TabsTrigger>
            <TabsTrigger value="validation">Validation Rules</TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upload Interface */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5" />
                    Upload FHIR Bundle
                  </CardTitle>
                  <CardDescription>
                    Upload FHIR R4 bundles with NAMASTE and ICD-11 dual coding
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600 mb-2">
                      Drop FHIR Bundle JSON file here or click to browse
                    </p>
                    <Button variant="outline" size="sm">
                      Select File
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Or paste FHIR Bundle JSON:</label>
                    <Textarea
                      value={fhirBundle}
                      onChange={(e) => setFhirBundle(e.target.value)}
                      className="min-h-[200px] font-mono text-sm"
                      placeholder="Paste your FHIR Bundle JSON here..."
                    />
                  </div>

                  <Button onClick={handleUpload} className="w-full">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload & Validate Bundle
                  </Button>
                </CardContent>
              </Card>

              {/* Upload Guidelines */}
              <Card>
                <CardHeader>
                  <CardTitle>Upload Guidelines</CardTitle>
                  <CardDescription>Requirements for FHIR bundle uploads</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">FHIR R4 Compliance</p>
                        <p className="text-xs text-gray-600">Must conform to FHIR R4 specification</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Dual Coding Required</p>
                        <p className="text-xs text-gray-600">Include both NAMASTE and ICD-11 codes in Condition resources</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">ABHA Integration</p>
                        <p className="text-xs text-gray-600">Patient identifiers must include ABHA ID</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Audit Metadata</p>
                        <p className="text-xs text-gray-600">Include consent and versioning metadata</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-800">File Size Limit</p>
                    <p className="text-xs text-blue-600">Maximum file size: 10MB per bundle</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload History</CardTitle>
                <CardDescription>View and manage previously uploaded FHIR bundles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {uploadedBundles.map((bundle) => (
                    <div key={bundle.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-full ${getStatusColor(bundle.status)}`}>
                          {getStatusIcon(bundle.status)}
                        </div>
                        <div>
                          <p className="font-medium">{bundle.filename}</p>
                          <p className="text-sm text-gray-600">
                            {bundle.resources} resources • Uploaded {bundle.uploadTime}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right text-sm">
                          {bundle.validation.errors > 0 && (
                            <Badge variant="destructive" className="mr-1">
                              {bundle.validation.errors} errors
                            </Badge>
                          )}
                          {bundle.validation.warnings > 0 && (
                            <Badge variant="secondary" className="mr-1">
                              {bundle.validation.warnings} warnings
                            </Badge>
                          )}
                          <Badge variant="outline">
                            {bundle.validation.info} info
                          </Badge>
                        </div>
                        
                        <div className="flex space-x-1">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="validation" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Validation Rules</CardTitle>
                  <CardDescription>FHIR R4 and dual coding validation requirements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Required Resources</p>
                        <p className="text-xs text-gray-600">Patient and Condition resources are mandatory</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Coding Systems</p>
                        <p className="text-xs text-gray-600">Must include NAMASTE, ICD-11 TM2, and Biomedicine codes</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Patient Identifiers</p>
                        <p className="text-xs text-gray-600">ABHA ID is required for all Patient resources</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Validation Statistics</CardTitle>
                  <CardDescription>Recent validation results</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Successful Validations</span>
                      <span className="text-green-600">89%</span>
                    </div>
                    <Progress value={89} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Dual Coding Compliance</span>
                      <span className="text-blue-600">76%</span>
                    </div>
                    <Progress value={76} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>ABHA Integration</span>
                      <span className="text-purple-600">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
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