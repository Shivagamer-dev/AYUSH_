import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface NAMASTECode {
  code: string;
  display: string;
  system: 'ayurveda' | 'siddha' | 'unani';
  category: string;
  whoTerminologyId?: string;
  icd11TM2Code?: string;
  icd11BiomedicineCode?: string;
}

interface ICD11Code {
  code: string;
  title: string;
  module: 'TM2' | 'Biomedicine';
  parent?: string;
  definition?: string;
}

interface TerminologyContextType {
  namasteCodes: NAMASTECode[];
  icd11Codes: ICD11Code[];
  searchNAMASTE: (query: string) => NAMASTECode[];
  searchICD11: (query: string) => ICD11Code[];
  translateCode: (code: string, from: string, to: string) => string | null;
  loadNAMASTEData: () => Promise<void>;
  syncWHOData: () => Promise<void>;
  loading: boolean;
}

const TerminologyContext = createContext<TerminologyContextType | undefined>(undefined);

export const useTerminology = () => {
  const context = useContext(TerminologyContext);
  if (context === undefined) {
    throw new Error('useTerminology must be used within a TerminologyProvider');
  }
  return context;
};

interface TerminologyProviderProps {
  children: ReactNode;
}

export const TerminologyProvider: React.FC<TerminologyProviderProps> = ({ children }) => {
  const [namasteCodes, setNamasteCodes] = useState<NAMASTECode[]>([]);
  const [icd11Codes, setIcd11Codes] = useState<ICD11Code[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock NAMASTE data
  const mockNAMASTEData: NAMASTECode[] = [
    {
      code: 'NAM001',
      display: 'Vata Dosha Imbalance',
      system: 'ayurveda',
      category: 'Dosha Disorders',
      whoTerminologyId: 'WHO-AY-001',
      icd11TM2Code: 'TM2.001',
      icd11BiomedicineCode: 'F48.9'
    },
    {
      code: 'NAM002',
      display: 'Pitta Dosha Excess',
      system: 'ayurveda',
      category: 'Dosha Disorders',
      whoTerminologyId: 'WHO-AY-002',
      icd11TM2Code: 'TM2.002',
      icd11BiomedicineCode: 'K59.9'
    },
    {
      code: 'NAM003',
      display: 'Kapha Stagnation',
      system: 'ayurveda',
      category: 'Dosha Disorders',
      whoTerminologyId: 'WHO-AY-003',
      icd11TM2Code: 'TM2.003',
      icd11BiomedicineCode: 'J44.1'
    },
    {
      code: 'SID001',
      display: 'Vadham Imbalance',
      system: 'siddha',
      category: 'Humoral Disorders',
      whoTerminologyId: 'WHO-SID-001',
      icd11TM2Code: 'TM2.101',
      icd11BiomedicineCode: 'F48.9'
    },
    {
      code: 'UNA001',
      display: 'Mizaj-e-Haar Imbalance',
      system: 'unani',
      category: 'Temperament Disorders',
      whoTerminologyId: 'WHO-UNA-001',
      icd11TM2Code: 'TM2.201',
      icd11BiomedicineCode: 'F48.9'
    }
  ];

  // Mock ICD-11 data
  const mockICD11Data: ICD11Code[] = [
    {
      code: 'TM2.001',
      title: 'Traditional Medicine Vata-related disorders',
      module: 'TM2',
      definition: 'Disorders related to Vata dosha imbalance in Ayurvedic medicine'
    },
    {
      code: 'TM2.002',
      title: 'Traditional Medicine Pitta-related disorders',
      module: 'TM2',
      definition: 'Disorders related to Pitta dosha excess in Ayurvedic medicine'
    },
    {
      code: 'F48.9',
      title: 'Neurotic disorder, unspecified',
      module: 'Biomedicine',
      definition: 'Unspecified neurotic disorder in biomedical classification'
    },
    {
      code: 'K59.9',
      title: 'Functional intestinal disorder, unspecified',
      module: 'Biomedicine',
      definition: 'Unspecified functional intestinal disorder'
    }
  ];

  const loadNAMASTEData = async () => {
    setLoading(true);
    try {
      // Simulate CSV ingestion
      await new Promise(resolve => setTimeout(resolve, 1000));
      setNamasteCodes(mockNAMASTEData);
    } catch (error) {
      console.error('Failed to load NAMASTE data:', error);
    } finally {
      setLoading(false);
    }
  };

  const syncWHOData = async () => {
    setLoading(true);
    try {
      // Simulate WHO ICD-API sync
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIcd11Codes(mockICD11Data);
    } catch (error) {
      console.error('Failed to sync WHO data:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchNAMASTE = (query: string): NAMASTECode[] => {
    if (!query) return namasteCodes.slice(0, 10);
    return namasteCodes.filter(code => 
      code.display.toLowerCase().includes(query.toLowerCase()) ||
      code.code.toLowerCase().includes(query.toLowerCase()) ||
      code.category.toLowerCase().includes(query.toLowerCase())
    );
  };

  const searchICD11 = (query: string): ICD11Code[] => {
    if (!query) return icd11Codes.slice(0, 10);
    return icd11Codes.filter(code => 
      code.title.toLowerCase().includes(query.toLowerCase()) ||
      code.code.toLowerCase().includes(query.toLowerCase())
    );
  };

  const translateCode = (code: string, from: string, to: string): string | null => {
    if (from === 'NAMASTE' && to === 'ICD11-TM2') {
      const namasteCode = namasteCodes.find(c => c.code === code);
      return namasteCode?.icd11TM2Code || null;
    }
    if (from === 'NAMASTE' && to === 'ICD11-Biomedicine') {
      const namasteCode = namasteCodes.find(c => c.code === code);
      return namasteCode?.icd11BiomedicineCode || null;
    }
    return null;
  };

  // Initialize with mock data
  React.useEffect(() => {
    loadNAMASTEData();
    syncWHOData();
  }, []);

  const value = {
    namasteCodes,
    icd11Codes,
    searchNAMASTE,
    searchICD11,
    translateCode,
    loadNAMASTEData,
    syncWHOData,
    loading
  };

  return (
    <TerminologyContext.Provider value={value}>
      {children}
    </TerminologyContext.Provider>
  );
};