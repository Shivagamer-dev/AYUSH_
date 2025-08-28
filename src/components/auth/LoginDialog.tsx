import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Key, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  const [abhaId, setAbhaId] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ abhaId, password });
      onOpenChange(false);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleOAuthLogin = async (provider: string) => {
    try {
      await login({ provider });
      onOpenChange(false);
      navigate('/dashboard');
    } catch (error) {
      console.error('OAuth login failed:', error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Secure Authentication
          </DialogTitle>
          <DialogDescription>
            Login to access the AYUSH EMR Terminology System
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="abha" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="abha">ABHA Login</TabsTrigger>
            <TabsTrigger value="oauth">OAuth 2.0</TabsTrigger>
          </TabsList>

          <TabsContent value="abha">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-4 w-4" />
                  ABHA Authentication
                </CardTitle>
                <CardDescription>
                  Login using your Ayushman Bharat Health Account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="abha-id">ABHA ID</Label>
                    <Input
                      id="abha-id"
                      placeholder="Enter your ABHA ID"
                      value={abhaId}
                      onChange={(e) => setAbhaId(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Authenticating...' : 'Login with ABHA'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="oauth">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Key className="h-4 w-4" />
                  OAuth 2.0 Providers
                </CardTitle>
                <CardDescription>
                  Login using institutional OAuth providers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => handleOAuthLogin('ayush-portal')}
                  disabled={loading}
                >
                  <div className="w-4 h-4 bg-green-600 rounded mr-2" />
                  AYUSH Portal
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => handleOAuthLogin('ndhm')}
                  disabled={loading}
                >
                  <div className="w-4 h-4 bg-blue-600 rounded mr-2" />
                  National Digital Health Mission
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => handleOAuthLogin('institutional')}
                  disabled={loading}
                >
                  <div className="w-4 h-4 bg-purple-600 rounded mr-2" />
                  Institutional SSO
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="text-center pt-4 border-t">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Badge variant="secondary" className="text-xs">ISO 22600</Badge>
            <Badge variant="secondary" className="text-xs">FHIR R4</Badge>
            <Badge variant="secondary" className="text-xs">OAuth 2.0</Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Secure authentication compliant with India EHR Standards 2016
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}