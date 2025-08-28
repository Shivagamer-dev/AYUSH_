import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Copy, 
  ExternalLink, 
  BookOpen,
  Stethoscope,
  Globe
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useTerminology } from '@/contexts/TerminologyContext';

export default function TerminologySearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSystem, setSelectedSystem] = useState<string>('all');
  const { searchNAMASTE, searchICD11 } = useTerminology();

  const namasteResults = searchNAMASTE(searchQuery);
  const icd11Results = searchICD11(searchQuery);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
  };

  const getSystemBadgeColor = (system: string) => {
    switch (system) {
      case 'ayurveda': return 'bg-green-100 text-green-700';
      case 'siddha': return 'bg-blue-100 text-blue-700';
      case 'unani': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Terminology Search</h1>
          <p className="text-gray-600">Search and explore NAMASTE codes, WHO terminologies, and ICD-11 mappings</p>
        </div>

        {/* Search Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Auto-complete Search
            </CardTitle>
            <CardDescription>
              Search across NAMASTE codes, WHO International Terminologies, and ICD-11 classifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search for medical terms, codes, or conditions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-lg"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex gap-2">
              <Button 
                variant={selectedSystem === 'all' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setSelectedSystem('all')}
              >
                All Systems
              </Button>
              <Button 
                variant={selectedSystem === 'ayurveda' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setSelectedSystem('ayurveda')}
              >
                Ayurveda
              </Button>
              <Button 
                variant={selectedSystem === 'siddha' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setSelectedSystem('siddha')}
              >
                Siddha
              </Button>
              <Button 
                variant={selectedSystem === 'unani' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setSelectedSystem('unani')}
              >
                Unani
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        <Tabs defaultValue="namaste" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="namaste" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              NAMASTE Codes ({namasteResults.length})
            </TabsTrigger>
            <TabsTrigger value="icd11" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              ICD-11 Codes ({icd11Results.length})
            </TabsTrigger>
            <TabsTrigger value="mapped" className="flex items-center gap-2">
              <Stethoscope className="h-4 w-4" />
              Dual Coding
            </TabsTrigger>
          </TabsList>

          <TabsContent value="namaste" className="space-y-4">
            <div className="grid gap-4">
              {namasteResults.map((code) => (
                <Card key={code.code} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <Badge className={getSystemBadgeColor(code.system)}>
                            {code.system.toUpperCase()}
                          </Badge>
                          <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                            {code.code}
                          </code>
                        </div>
                        <h3 className="font-semibold text-gray-900">{code.display}</h3>
                        <p className="text-sm text-gray-600">Category: {code.category}</p>
                        
                        {/* Mappings */}
                        <div className="flex flex-wrap gap-2 mt-3">
                          {code.whoTerminologyId && (
                            <Badge variant="outline" className="text-xs">
                              WHO: {code.whoTerminologyId}
                            </Badge>
                          )}
                          {code.icd11TM2Code && (
                            <Badge variant="outline" className="text-xs">
                              ICD-11 TM2: {code.icd11TM2Code}
                            </Badge>
                          )}
                          {code.icd11BiomedicineCode && (
                            <Badge variant="outline" className="text-xs">
                              ICD-11 Bio: {code.icd11BiomedicineCode}
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleCopyCode(code.code)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {namasteResults.length === 0 && searchQuery && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-500">No NAMASTE codes found for "{searchQuery}"</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="icd11" className="space-y-4">
            <div className="grid gap-4">
              {icd11Results.map((code) => (
                <Card key={code.code} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <Badge variant={code.module === 'TM2' ? 'default' : 'secondary'}>
                            {code.module}
                          </Badge>
                          <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                            {code.code}
                          </code>
                        </div>
                        <h3 className="font-semibold text-gray-900">{code.title}</h3>
                        {code.definition && (
                          <p className="text-sm text-gray-600">{code.definition}</p>
                        )}
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleCopyCode(code.code)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {icd11Results.length === 0 && searchQuery && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-500">No ICD-11 codes found for "{searchQuery}"</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="mapped" className="space-y-4">
            <div className="grid gap-4">
              {namasteResults
                .filter(code => code.icd11TM2Code || code.icd11BiomedicineCode)
                .map((code) => (
                <Card key={code.code} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      {/* Primary NAMASTE Code */}
                      <div className="border-l-4 border-blue-500 pl-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getSystemBadgeColor(code.system)}>
                            NAMASTE
                          </Badge>
                          <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                            {code.code}
                          </code>
                        </div>
                        <h3 className="font-semibold">{code.display}</h3>
                      </div>

                      {/* Mapped Codes */}
                      <div className="grid md:grid-cols-2 gap-4">
                        {code.icd11TM2Code && (
                          <div className="border border-gray-200 rounded p-3">
                            <Badge variant="outline" className="mb-2">ICD-11 TM2</Badge>
                            <code className="block text-sm font-mono">{code.icd11TM2Code}</code>
                          </div>
                        )}
                        {code.icd11BiomedicineCode && (
                          <div className="border border-gray-200 rounded p-3">
                            <Badge variant="outline" className="mb-2">ICD-11 Biomedicine</Badge>
                            <code className="block text-sm font-mono">{code.icd11BiomedicineCode}</code>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}