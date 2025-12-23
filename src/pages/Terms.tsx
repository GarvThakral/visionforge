import { FileText, AlertCircle, CheckCircle } from 'lucide-react';
import SimplePageLayout from '../components/SimplePageLayout';

interface TermsProps {
  onNavigate: (page: any) => void;
}

export default function Terms({ onNavigate }: TermsProps) {
  return (
    <SimplePageLayout onNavigate={onNavigate} title="Terms of Service">
      <div className="text-center mb-12">
        <p className="text-gray-600 dark:text-gray-400">
          Last updated: December 13, 2024
        </p>
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl text-gray-900 dark:text-white mb-4">Agreement to Terms</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            By accessing or using VisionForge, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this platform.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="text-violet-600 dark:text-violet-400" size={24} />
            <h2 className="text-2xl text-gray-900 dark:text-white">Use License</h2>
          </div>
          <div className="space-y-4 text-gray-600 dark:text-gray-400">
            <p className="leading-relaxed">
              Permission is granted to temporarily use VisionForge for personal or commercial purposes. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span>•</span>
                <span>Modify or copy the materials or software</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Use the materials for any commercial purpose without proper subscription</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Attempt to reverse engineer any software contained on VisionForge</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Remove any copyright or proprietary notations</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Transfer the materials to another person or "mirror" the materials on any other server</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="text-violet-600 dark:text-violet-400" size={24} />
            <h2 className="text-2xl text-gray-900 dark:text-white">User Responsibilities</h2>
          </div>
          <div className="space-y-4 text-gray-600 dark:text-gray-400">
            <p className="leading-relaxed">As a user of VisionForge, you agree to:</p>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span>•</span>
                <span>Provide accurate, current, and complete information during registration</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Maintain the security of your account credentials</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Notify us immediately of any unauthorized access to your account</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Use the service in compliance with all applicable laws</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Not upload malicious code or engage in harmful activities</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>Respect intellectual property rights of others</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="text-violet-600 dark:text-violet-400" size={24} />
            <h2 className="text-2xl text-gray-900 dark:text-white">Disclaimer</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            The materials on VisionForge are provided on an 'as is' basis. VisionForge makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl text-gray-900 dark:text-white mb-4">Limitations of Liability</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            In no event shall VisionForge or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on VisionForge, even if VisionForge or a VisionForge authorized representative has been notified orally or in writing of the possibility of such damage.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl text-gray-900 dark:text-white mb-4">Governing Law</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            These terms and conditions are governed by and construed in accordance with the laws of California, United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8">
          <h2 className="text-2xl text-gray-900 dark:text-white mb-4">Contact Information</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <div className="text-violet-600 dark:text-violet-400">
            <p>Email: legal@visionforge.ai</p>
            <p>Address: 123 Market St, San Francisco, CA 94103</p>
          </div>
        </div>
      </div>
    </SimplePageLayout>
  );
}
