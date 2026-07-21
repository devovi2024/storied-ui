// src/pages/About/About.jsx

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 mb-6 text-center">
            About Us
          </h1>

          <div className="space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed">
            <p>
              This is a platform built for developers, by developers. 
              The goal is simple — to create a space where coding, learning, 
              and building happen without barriers.
            </p>

            <p>
              Every tool, every resource, and every feature is designed 
              with one thing in mind: making development easier, faster, 
              and more enjoyable for everyone.
            </p>

            <p>
              The journey started with a simple idea — that great software 
              comes from great people, and great people need great tools. 
              That belief drives everything here.
            </p>

            <div className="border-t border-gray-200 my-8 pt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                What drives this platform
              </h2>
              <ul className="list-disc pl-6 space-y-3">
                <li>Clean, maintainable code that stands the test of time</li>
                <li>Tools that solve real problems, not create new ones</li>
                <li>A community where knowledge flows freely</li>
                <li>Continuous improvement and learning</li>
                <li>Building things that actually matter</li>
              </ul>
            </div>

            <div className="border-t border-gray-200 my-8 pt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                The team behind it
              </h2>
              <p>
                A small group of engineers, designers, and dreamers who 
                believe in the power of code to change the world. 
                Different backgrounds, same vision — to build something 
                meaningful and lasting.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200 mt-8 text-center">
              <p className="text-gray-700 font-medium">
                Ready to build something amazing?
              </p>
          
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;