import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ArrowRight, 
  ArrowLeftRight, 
  Copy, 
  CheckCircle, 
  AlertCircle,
  Download,
  Upload
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useTerminology } from '@/contexts/TerminologyContext';

export default function CodeMapping() {
  const [sourceCode, setSourceCode] = useState('');
  const [sourceSystem, setSourceSystem] = useState('NAMASTE');
  const [targetSystem, setTargetSystem] = useState('ICD11-TM2');
  const [translationResults, setTranslationResults] = useState<Array<{
    sourceCode: string;
    sourceSystem: string;
    sourceDisplay: string;
    targetCode: string | null;
    targetSystem: string;
    confidence: number;
    status: string;
  }>>([]);
  const { translateCode, namasteCodes } = useTerminology();

  const handleTranslate = () => {
    const result = translateCode(sourceCode, sourceSystem, targetSystem);
    if (result) {
      const sourceRecord = namasteCodes.find(c => c.code === sourceCode);
      setTranslationResults([{
        sourceCode,
        sourceSystem,
        sourceDisplay: sourceRecord?.display || 'Unknown',
        targetCode: result,
        targetSystem,
        confidence: 0.95,
        status: 'mapped'
      }]);
    } else {
      setTranslationResults([{
        sourceCode,
        sourceSystem,
        sourceDisplay: 'Code not found',
        targetCode: null,
        targetSystem,
        confidence: 0,
        status: 'unmapped'
      }]);
    }
  };

  const mappingExamples = [
    {
      namasteCode: 'NAM001',
      namasteDisplay: 'Vata Dosha Imbalance',
      tm2Code: 'TM2.001',
      tm2Display: 'Traditional Medicine Vata-related disorders',
      bioCode: 'F48.9',
      bioDisplay: 'Neurotic disorder, unspecified',
      confidence: 0.92
    },
    {
      namasteCode: 'NAM002',
      namasteDisplay: 'Pitta Dosha Excess',
      tm2Code: 'TM2.002',
      tm2Display: 'Traditional Medicine Pitta-related disorders',
      bioCode: 'K59.9',
      bioDisplay: 'Functional intestinal disorder, unspecified',
      confidence: 0.88
    },
    {
      namasteCode: 'SID001',
      namasteDisplay: 'Vadham Imbalance',
      tm2Code: 'TM2.101',
      tm2Display: 'Traditional Medicine Vadham-related disorders',
      bioCode: 'F48.9',
      bioDisplay: 'Neurotic disorder, unspecified',
      confidence: 0.85
    }
  ];

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Code Mapping & Translation</h1>
          <p className="text-gray-600">Translate between NAMASTE codes and ICD-11 classifications</p>
        </div>

        <Tabs defaultValue="translate" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="translate">Code Translation</TabsTrigger>
            <TabsTrigger value="examples">Mapping Examples</TabsTrigger>
            <TabsTrigger value="bulk">Bulk Operations</TabsTrigger>
          </TabsList>

          <TabsContent value="translate" className="space-y-6">
            {/* Translation Interface */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowLeftRight className="h-5 w-5" />
                  NAMASTE ↔ ICD-11 Translation
                </CardTitle>
                <CardDescription>
                  Convert codes between NAMASTE and ICD-11 (TM2 & Biomedicine) systems
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                  <div className="space-y-2">
                    <Label htmlFor="source-system">Source System</Label>
                    <Select value={sourceSystem} onValueChange={setSourceSystem}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NAMASTE">NAMASTE</SelectItem>
                        <SelectItem value="ICD11-TM2">ICD-11 TM2</SelectItem>
                        <SelectItem value="ICD11-Biomedicine">ICD-11 Biomedicine</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="h-6 w-6 text-gray-400" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="target-system">Target System</Label>
                    <Select value={targetSystem} onValueChange={setTargetSystem}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ICD11-TM2">ICD-11 TM2</SelectItem>
                        <SelectItem value="ICD11-Biomedicine">ICD-11 Biomedicine</SelectItem>
                        <SelectItem value="NAMASTE">NAMASTE</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="source-code">Source Code</Label>
                  <div className="flex gap-2">
                    <Input
                      id="source-code"
                      placeholder="Enter code to translate (e.g., NAM001)"
                      value={sourceCode}
                      onChange={(e) => setSourceCode(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={handleTranslate} disabled={!sourceCode}>
                      Translate
                    </Button>
                  </div>
                </div>

                {/* Translation Results */}
                {translationResults.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-semibold">Translation Results</h3>
                    {translationResults.map((result, index) => (
                      <Card key={index} className="border-l-4 border-blue-500">
                        <CardContent className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Source */}
                            <div>
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline">{result.sourceSystem}</Badge>
                                {result.status === 'mapped' ? (
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                ) : (
                                  <AlertCircle className="h-4 w-4 text-red-500" />
                                )}
                              </div>
                              <code className="block text-sm font-mono bg-gray-100 p-2 rounded mb-1">
                                {result.sourceCode}
                              </code>
                              <p className="text-sm text-gray-600">{result.sourceDisplay}</p>
                            </div>

                            <div className="flex justify-center items-center">
                              <ArrowRight className="h-6 w-6 text-blue-500" />
                            </div>

                            {/* Target */}
                            <div>
                              <Badge variant="outline" className="mb-2">{result.targetSystem}</Badge>
                              {result.targetCode ? (
                                <>
                                  <code className="block text-sm font-mono bg-gray-100 p-2 rounded mb-1">
                                    {result.targetCode}
                                  </code>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600">
                                      Confidence: {(result.confidence * 100).toFixed(0)}%
                                    </span>
                                    <Button size="sm" variant="outline" onClick={() => navigator.clipboard.writeText(result.targetCode)}>
                                      <Copy className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </>
                              ) : (
                                <p className="text-sm text-red-600">No mapping found</p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="examples" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Mapping Examples</CardTitle>
                <CardDescription>
                  Examples of successful NAMASTE to ICD-11 code mappings with dual coding
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mappingExamples.map((example, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        {/* NAMASTE Code */}
                        <div className="border-l-4 border-green-500 pl-4">
                          <Badge className="bg-green-100 text-green-700 mb-2">NAMASTE</Badge>
                          <code className="block text-sm font-mono bg-gray-100 p-2 rounded mb-1">
                            {example.namasteCode}
                          </code>
                          <p className="text-sm font-medium">{example.namasteDisplay}</p>
                        </div>

                        {/* ICD-11 TM2 */}
                        <div className="border-l-4 border-blue-500 pl-4">
                          <Badge className="bg-blue-100 text-blue-700 mb-2">ICD-11 TM2</Badge>
                          <code className="block text-sm font-mono bg-gray-100 p-2 rounded mb-1">
                            {example.tm2Code}
                          </code>
                          <p className="text-sm font-medium">{example.tm2Display}</p>
                        </div>

                        {/* ICD-11 Biomedicine */}
                        <div className="border-l-4 border-purple-500 pl-4">
                          <Badge className="bg-purple-100 text-purple-700 mb-2">ICD-11 Bio</Badge>
                          <code className="block text-sm font-mono bg-gray-100 p-2 rounded mb-1">
                            {example.bioCode}
                          </code>
                          <p className="text-sm font-medium">{example.bioDisplay}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <Badge variant="outline">
                          Confidence: {(example.confidence * 100).toFixed(0)}%
                        </Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Copy className="h-3 w-3 mr-1" />
                            Copy Mapping
                          </Button>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bulk" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bulk Import */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5" />
                    Bulk Import
                  </CardTitle>
                  <CardDescription>
                    Import multiple codes for batch translation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600 mb-2">
                      Drop CSV file here or click to browse
                    </p>
                    <Button variant="outline" size="sm">
                      Select File
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Supported formats: CSV with columns for source codes and target systems
                  </p>
                </CardContent>
              </Card>

              {/* Bulk Export */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    Bulk Export
                  </CardTitle>
                  <CardDescription>
                    Export mapping results and reports
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Button className="w-full justify-start" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Export All Mappings (CSV)
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Export Unmapped Codes (CSV)
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Generate Mapping Report (PDF)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Batch Processing Status */}
            <Card>
              <CardHeader>
                <CardTitle>Batch Processing Status</CardTitle>
                <CardDescription>Monitor bulk translation operations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">NAMASTE to ICD-11 TM2 Batch</p>
                      <p className="text-sm text-gray-600">1,247 codes • Started 2 hours ago</p>
                    </div>
                    <Badge className="bg-green-100 text-green-700">Completed</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Bulk Validation Process</p>
                      <p className="text-sm text-gray-600">856 codes • Started 30 minutes ago</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-700">Processing</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}