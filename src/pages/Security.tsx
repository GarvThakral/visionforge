import { Shield, Lock, Key, Eye, FileCheck, Server, AlertTriangle, CheckCircle } from 'lucide-react';
import SimplePageLayout from '../components/SimplePageLayout';

interface SecurityProps {
  onNavigate: (page: any) => void;
}

export default function Security({ onNavigate }: SecurityProps) {
  const features = [
    {
      icon: Lock,
      title: 'End-to-End Encryption',
      description: 'All data is encrypted in transit using TLS 1.3 and at rest using AES-256 encryption.'
    },
    {
      icon: Key,
      title: 'Access Controls',
      description: 'Role-based access control (RBAC) with granular permissions and multi-factor authentication (MFA).'
    },
    {
      icon: Server,
      title: 'Infrastructure Security',
      description: 'SOC 2 Type II certified infrastructure with regular third-party security audits and penetration testing.'
    },
    {
      icon: Eye,
      title: 'Audit Logging',
      description: 'Comprehensive audit trails for all user actions, API calls, and system events.'
    },
    {
      icon: FileCheck,
      title: 'Compliance',
      description: 'GDPR, CCPA, and HIPAA compliant. Regular compliance audits and certifications.'
    },
    {
      icon: AlertTriangle,
      title: 'Threat Detection',
      description: 'Real-time monitoring and automated threat detection with incident response procedures.'
    }
  ];

  const certifications = [
    { name: 'SOC 2 Type II', icon: '✓', color: 'text-green-500' },
    { name: 'ISO 27001', icon: '✓', color: 'text-green-500' },
    { name: 'GDPR Compliant', icon: '✓', color: 'text-green-500' },
    { name: 'HIPAA Compliant', icon: '✓', color: 'text-green-500' },
    { name: 'CCPA Compliant', icon: '✓', color: 'text-green-500' },
    { name: 'PCI DSS', icon: '✓', color: 'text-green-500' }
  ];

  const practices = [
    'Regular security training for all employees',
    'Background checks for all team members',
    'Secure software development lifecycle (SDLC)',
    'Regular vulnerability scanning and patching',
    'Incident response and disaster recovery plans',
    'Data backup and redundancy systems',
    'Network segmentation and firewalls',
    '24/7 security monitoring and alerts'
  ];

  return (
    <SimplePageLayout onNavigate={onNavigate} title="Security">
      <div className="text-center mb-12">
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Your data security is our top priority. Learn about our comprehensive security measures and compliance certifications.
        </p>
      </div>

      {/* Security Features */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div 
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 dark:from-violet-500/20 dark:to-fuchsia-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon className="text-violet-600 dark:text-violet-400" size={24} />
              </div>
              <h3 className="text-lg text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* Certifications */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 mb-16">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-8 text-center">Certifications & Compliance</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl"
            >
              <CheckCircle className="text-green-500" size={24} />
              <span className="text-gray-900 dark:text-white">{cert.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Security Practices */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 mb-16">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="text-violet-600 dark:text-violet-400" size={32} />
          <h2 className="text-3xl text-gray-900 dark:text-white">Our Security Practices</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {practices.map((practice, index) => (
            <div 
              key={index}
              className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
            >
              <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={18} />
              <span>{practice}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Responsible Disclosure */}
      <div className="bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 dark:from-violet-600/20 dark:to-fuchsia-600/20 border border-violet-500/20 rounded-2xl p-12 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="text-violet-600 dark:text-violet-400" size={32} />
          <h2 className="text-3xl text-gray-900 dark:text-white">Responsible Disclosure</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          We take security vulnerabilities seriously. If you discover a security issue, please report it responsibly:
        </p>
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 mb-4">
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            <strong className="text-gray-900 dark:text-white">Email:</strong> security@visionforge.ai
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            <strong className="text-gray-900 dark:text-white">PGP Key:</strong> Available upon request
          </p>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          We typically respond within 24 hours and will work with you to address the issue promptly.
        </p>
      </div>

      {/* CTA */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-4">Questions About Security?</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Contact our security team for more information
        </p>
        <button 
          onClick={() => onNavigate('contact')}
          className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all"
        >
          Contact Security Team
        </button>
      </div>
    </SimplePageLayout>
  );
}
