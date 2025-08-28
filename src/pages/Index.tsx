import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Search, Database, Upload, FileText, Settings, Activity } from 'lucide-react';
import { LoginDialog } from '@/components/auth/LoginDialog';

export default function Index() {
  const [showLogin, setShowLogin] = useState(false);

  const features = [
    {
      icon: <Database className="h-8 w-8" />,
      title: "FHIR R4 Compliant",
      description: "Full compliance with FHIR R4 standards for healthcare interoperability"
    },
    {
      icon: <Search className="h-8 w-8" />,
      title: "NAMASTE Integration",
      description: "Support for 4,500+ standardized Ayurveda, Siddha, and Unani disorder terms"
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "WHO ICD-11 Mapping",
      description: "Seamless integration with WHO ICD-11 TM2 and Biomedicine modules"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "OAuth 2.0 Security",
      description: "ABHA token-based authentication with ISO 22600 access control"
    }
  ];

  const modules = [
    {
      href: "/dashboard",
      icon: <Activity className="h-5 w-5" />,
      title: "Dashboard",
      description: "Overview of system status and analytics"
    },
    {
      href: "/search",
      icon: <Search className="h-5 w-5" />,
      title: "Terminology Search",
      description: "Auto-complete search for medical terminologies"
    },
    {
      href: "/mapping",
      icon: <Database className="h-5 w-5" />,
      title: "Code Mapping",
      description: "NAMASTE ↔ ICD-11 code translation"
    },
    {
      href: "/upload",
      icon: <Upload className="h-5 w-5" />,
      title: "FHIR Bundle Upload",
      description: "Upload and process FHIR bundles"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">AYUSH EMR</h1>
          </div>
          <Button onClick={() => setShowLogin(true)} className="bg-blue-600 hover:bg-blue-700">
            Login with ABHA
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            FHIR R4 Compliant • ISO 22600 Secure
          </Badge>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            AYUSH EMR Terminology Integration System
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A comprehensive FHIR-compliant terminology microservice that harmonizes India's NAMASTE codes 
            with WHO ICD-11 for seamless traditional medicine documentation and global interoperability.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700" onClick={() => setShowLogin(true)}>
              Get Started
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/search">Explore Terminologies</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">System Modules</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {modules.map((module, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer group" asChild>
                <Link to={module.href}>
                  <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {module.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                      <CardDescription>{module.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Compliance & Standards</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">India EHR Standards 2016</h3>
              <p className="opacity-90">Full compliance with national EHR standards including FHIR R4 APIs</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">International Standards</h3>
              <p className="opacity-90">SNOMED CT, LOINC semantics, and WHO ICD-11 integration</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Security & Privacy</h3>
              <p className="opacity-90">ISO 22600 access control with ABHA-linked OAuth 2.0</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white">
        <div className="container mx-auto text-center">
          <p>&copy; 2024 AYUSH EMR Terminology Integration System. Built for healthcare interoperability.</p>
        </div>
      </footer>

      <LoginDialog open={showLogin} onOpenChange={setShowLogin} />
    </div>
  );
}