import {
  FiBookOpen,
  FiFileText,
  FiVideo,
  FiBriefcase,
} from 'react-icons/fi';

const Resources = () => {
  const resources = [
    {
      id: 1,
      title: 'Polar Books',
      description: 'Essential reads for your journey through the frozen frontiers of knowledge.',
      icon: FiBookOpen,
      stats: '24+ titles',
      tag: 'Explore',
    },
    {
      id: 2,
      title: 'Ice Docs',
      description: 'Crystal-clear documentation for mastering modern development tools.',
      icon: FiFileText,
      stats: '120+ guides',
      tag: ' Read',
    },
    {
      id: 3,
      title: 'Glacier Videos',
      description: 'Immersive screencasts that flow smoothly through complex concepts.',
      icon: FiVideo,
      stats: '50+ hours',
      tag: 'Watch',
    },
    {
      id: 4,
      title: 'Expedition Services',
      description: 'Professional guidance to navigate your development challenges.',
      icon: FiBriefcase,
      stats: '200+ clients',
      tag: 'Connect',
    },
  ];

  return (
    <section 
      className="container mx-16 py-12 lg:py-18   bg-gradient-to-b from-slate-50 via-blue-50/30 to-white relative overflow-hidden"
    >
      <div className="relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-slate-800 tracking-tight">
            <span className="font-semibold">
              Explore
            </span>
            <span className="font-light text-slate-400 mx-3">•</span>
            <span className="font-light">Learn</span>
            <span className="font-light text-slate-400 mx-3">•</span>
            <span className="font-semibold">
              Grow
            </span>
          </h2>
          
          <p className="mt-4 text-lg text-slate-900 max-w-2xl mx-auto font-light leading-relaxed">
            Discover carefully curated resources to navigate development journey through the icy landscapes of technology.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource) => {
            const Icon = resource.icon;

            return (
              <div
                key={resource.id}
                className="group relative"
              >
                <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 h-full">
                  <div className="flex flex-col h-full">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 pt-1">
                        {resource.title}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-600 mt-2">
                      {resource.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Resources;