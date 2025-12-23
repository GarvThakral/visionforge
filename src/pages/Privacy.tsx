import { Shield, Lock, Eye, FileText } from 'lucide-react';
import SimplePageLayout from '../components/SimplePageLayout';

interface PrivacyProps {
  onNavigate: (page: any) => void;
}

export default function Privacy({ onNavigate }: PrivacyProps) {
  return (
    <SimplePageLayout onNavigate={onNavigate} title="Privacy Policy">
      <div className="text-center mb-12">
        <p className="text-gray-600 dark:text-gray-400">
          Last updated: December 13, 2024
        </p>
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl text-gray-900 dark:text-white mb-4">Introduction</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            At VisionForge, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform and services. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site or use our services.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="text-violet-600 dark:text-violet-400" size={24} />
            <h2 className="text-2xl text-gray-900 dark:text-white">Information We Collect</h2>
          </div>
          <div className="space-y-4 text-gray-600 dark:text-gray-400">
            <div>
              <h3 className="text-lg text-gray-900 dark:text-white mb-2">Personal Information</h3>
              <p className="leading-relaxed">
                We collect information that you provide directly to us, including name, email address, company name, and payment information when you create an account or subscribe to our services.
              </p>
            </div>
            <div>
              <h3 className="text-lg text-gray-900 dark:text-white mb-2">Usage Data</h3>
              <p className="leading-relaxed">
                We automatically collect information about your interaction with our platform, including IP address, browser type, pages visited, time spent on pages, and other diagnostic data.
              </p>
            </div>
            <div>
              <h3 className="text-lg text-gray-900 dark:text-white mb-2">Training Data</h3>
              <p className="leading-relaxed">
                We collect and store the datasets, images, annotations, and models you upload to our platform. This data is used solely to provide our services to you.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="text-violet-600 dark:text-violet-400" size={24} />
            <h2 className="text-2xl text-gray-900 dark:text-white">How We Use Your Information</h2>
          </div>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li className="flex gap-2">
              <span>•</span>
              <span>To provide, maintain, and improve our services</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>To process your transactions and manage your account</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>To communicate with you about updates, security alerts, and support</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>To analyze usage patterns and improve our platform</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>To detect, prevent, and address technical issues and fraud</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-violet-600 dark:text-violet-400" size={24} />
            <h2 className="text-2xl text-gray-900 dark:text-white">Data Security</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            We implement appropriate technical and organizational security measures to protect your personal information:
          </p>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li className="flex gap-2">
              <span>•</span>
              <span>End-to-end encryption for data in transit and at rest</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Regular security audits and penetration testing</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>SOC 2 Type II certification</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Access controls and authentication requirements</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Employee security training and background checks</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Eye className="text-violet-600 dark:text-violet-400" size={24} />
            <h2 className="text-2xl text-gray-900 dark:text-white">Your Rights</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            You have the right to:
          </p>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li className="flex gap-2">
              <span>•</span>
              <span>Access your personal information</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Correct inaccurate or incomplete data</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Request deletion of your data</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Object to or restrict processing</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Export your data in a portable format</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl text-gray-900 dark:text-white mb-4">Contact Us</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            If you have questions or concerns about this Privacy Policy or our data practices, please contact us at:
          </p>
          <div className="mt-4 text-violet-600 dark:text-violet-400">
            <p>Email: privacy@visionforge.ai</p>
            <p>Address: 123 Market St, San Francisco, CA 94103</p>
          </div>
        </div>
      </div>
    </SimplePageLayout>
  );
}
