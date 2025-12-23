import SimplePageLayout from '../components/SimplePageLayout';
import UseCasesSection from '../components/UseCasesSection';

interface UseCasesProps {
  onNavigate: (page: any) => void;
}

export default function UseCases({ onNavigate }: UseCasesProps) {
  const useCases = [
    {
      title: 'Autonomous Vehicles',
      description: 'Build and deploy models for object detection, lane detection, and traffic sign recognition with real-time inference capabilities.',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop'
    },
    {
      title: 'Medical Imaging',
      description: 'Develop accurate diagnostic tools for X-rays, MRIs, and CT scans with HIPAA-compliant infrastructure and precision annotation tools.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop'
    },
    {
      title: 'Retail & Inventory',
      description: 'Automate product recognition, shelf monitoring, and inventory management with edge-deployable models for retail environments.',
      image: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=800&auto=format&fit=crop'
    },
    {
      title: 'Manufacturing & Quality Control',
      description: 'Detect defects and anomalies in production lines with high-speed inference and automated quality assurance workflows.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop'
    }
  ];

  return (
    <SimplePageLayout onNavigate={onNavigate} title="Use Cases">
      <div className="text-center mb-12">
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Discover how teams across industries are leveraging VisionForge to build 
          cutting-edge computer vision applications.
        </p>
      </div>

      <UseCasesSection useCases={useCases} />

      {/* Additional Industries */}
      <div className="mt-16 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-8 text-center">More Industries We Serve</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Agriculture', desc: 'Crop monitoring and yield prediction', emoji: '🌾' },
            { name: 'Security', desc: 'Surveillance and threat detection', emoji: '🔒' },
            { name: 'Sports', desc: 'Performance analysis and tracking', emoji: '⚽' },
            { name: 'Real Estate', desc: 'Property analysis and valuation', emoji: '🏠' },
            { name: 'Fashion', desc: 'Style recognition and recommendations', emoji: '👗' },
            { name: 'Wildlife', desc: 'Species identification and conservation', emoji: '🦁' }
          ].map((industry, index) => (
            <div 
              key={index}
              className="p-6 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-center hover:border-violet-500/50 transition-colors"
            >
              <div className="text-4xl mb-3">{industry.emoji}</div>
              <h3 className="text-lg text-gray-900 dark:text-white mb-2">{industry.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{industry.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 dark:from-violet-600/20 dark:to-fuchsia-600/20 border border-violet-500/20 rounded-2xl p-12 text-center">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-4">Ready to Build Your Solution?</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Start your free trial today and see what's possible
        </p>
        <button 
          onClick={() => onNavigate('signup')}
          className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all"
        >
          Get Started Free
        </button>
      </div>
    </SimplePageLayout>
  );
}