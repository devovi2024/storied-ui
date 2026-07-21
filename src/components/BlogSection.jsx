// src/components/Blog/BlogSection.jsx
import {
  FiBookOpen,
  FiCpu,
  FiGitBranch,
  FiCommand,
  FiZap,
} from 'react-icons/fi';

const BlogSection = () => {
  const concepts = [
    {
      id: 1,
      title: "The Architecture of Thought",
      subtitle: "How thoughts shape the structure of consciousness",
      icon: FiCpu,
      color: "from-violet-600 to-indigo-600",
      gradient: "from-violet-50 to-indigo-50",
    },
    {
      id: 2,
      title: "Beyond the Surface",
      subtitle: "Finding deeper meaning in everyday existence",
      icon: FiCommand,
      color: "from-amber-600 to-orange-600",
      gradient: "from-amber-50 to-orange-50",
    },
    {
      id: 3,
      title: "The Mind's Journey",
      subtitle: "Where reason meets intuition in understanding",
      icon: FiZap,
      color: "from-emerald-600 to-teal-600",
      gradient: "from-emerald-50 to-teal-50",
    },
    {
      id: 4,
      title: "Eternal ",
      subtitle: "The timeless nature of true understanding",
      icon: FiGitBranch,
      color: "from-rose-600 to-pink-600",
      gradient: "from-rose-50 to-pink-50",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white">


      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20">
    

          <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 font-serif">
            The Silent Truth
          </h2>

          <p className="text-base md:text-lg text-gray-900 max-w-2xl mx-auto font-light leading-relaxed">
            Exploring the timeless truths that shape understanding,
            and the deeper patterns that connect all existence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {concepts.map((item) => (
              <div key={item.id} className="group block relative">
                <div className={`relative bg-linear-to-br ${item.gradient} rounded-2xl p-6 border border-gray-200 hover:border-gray-300 transition-all duration-500 overflow-hidden shadow-sm hover:shadow-md`}>
                  <div className={`absolute inset-0 bg-linear-to-r ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  <div className="relative flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-linear-to-br ${item.color} bg-opacity-10 shrink-0`}>
                      <item.icon className={`size-6 text-transparent bg-clip-text bg-linear-to-r ${item.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-gray-800 group-hover:text-indigo-600 transition-colors font-serif">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1 font-light">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <FiBookOpen className="size-5 text-indigo-600" />
                <h3 className="text-sm font-serif text-gray-600">Sacred Verses</h3>
              </div>
              <div className="space-y-3 font-serif text-sm">
                <div className="flex items-start gap-3 text-gray-700 hover:text-indigo-600 transition-colors">
                  <span className="text-indigo-400">✦</span>
                  <span>"The whole is greater than the sum of its parts."</span>
                </div>
                <div className="flex items-start gap-3 text-gray-700 hover:text-indigo-600 transition-colors">
                  <span className="text-indigo-400">✦</span>
                  <span>"Simplicity is the ultimate sophistication."</span>
                </div>
                <div className="flex items-start gap-3 text-gray-700 hover:text-indigo-600 transition-colors">
                  <span className="text-indigo-400">✦</span>
                  <span>"To create is to bring order out of chaos."</span>
                </div>
                <div className="flex items-start gap-3 text-gray-700 hover:text-indigo-600 transition-colors">
                  <span className="text-indigo-400">✦</span>
                  <span>"Meaning emerges from the space between."</span>
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200">
              <div className="flex items-center gap-2 mb-3">
                <FiZap className="size-5 text-amber-600" />
                <span className="text-xs font-serif text-amber-700">Eternal </span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-light italic">
                "In the beginning there was the Thought, 
                and the Thought was with Reason, 
                and the Thought was Reason itself."
              </p>
              <div className="mt-4 flex items-center gap-3 text-xs text-gray-500">
                <span>✦ 7:1</span>
                <span className="w-px h-4 bg-gray-300" />
                <span className="font-serif">eternal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;