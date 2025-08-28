import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Dashboard from './pages/Dashboard';
import TerminologySearch from './pages/TerminologySearch';
import CodeMapping from './pages/CodeMapping';
import FHIRBundleUpload from './pages/FHIRBundleUpload';
import AuditTrail from './pages/AuditTrail';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import { AuthProvider } from './contexts/AuthContext';
import { TerminologyProvider } from './contexts/TerminologyContext';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TerminologyProvider>
        <TooltipProvider>
          <Toaster />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/search" element={<TerminologySearch />} />
              <Route path="/mapping" element={<CodeMapping />} />
              <Route path="/upload" element={<FHIRBundleUpload />} />
              <Route path="/audit" element={<AuditTrail />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </TerminologyProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;