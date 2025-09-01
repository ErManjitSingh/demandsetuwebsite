import { Instagram, Facebook, Twitter, Linkedin, Youtube, Users, Building2, Award, Shield, Clock, MapPin } from 'lucide-react';

const WhyDemandSetuSection = () => {
  return (
    <>
      {/* Top Why Demandsetu Section */}
      <section className="bg-orange-500 pb-12 pt-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 text-center text-5xl font-bold text-white sm:text-left">
                Why Demandsetu Tours?
              </h3>
              <h5 className="mb-6 text-2xl font-semibold text-white">
                We have experience to deal with metropolitan cities with 150+ ground team suppliers.
              </h5>
            </div>
            <div className="text-center">
              <div className="inline-block">
                <div className="m-4 flex h-32 w-32 items-center justify-center rounded-full bg-orange-200">
                  <Users className="h-16 w-16 text-orange-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="bg-gray-900 pb-8 pt-8 text-white">
        <div className="mx-auto max-w-7xl px-4">
          {/* Social Icons */}
          {/* <div className="mb-6 flex flex-wrap justify-center gap-6">
            {[
              { Icon: Instagram, href: '#' },
              { Icon: Facebook, href: '#' },
              { Icon: Twitter, href: '#' },
              { Icon: Linkedin, href: '#' },
              { Icon: Youtube, href: '#' },
            ].map(({ Icon, href }, idx) => (
              <a
                key={idx}
                href={href}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 hover:scale-110 active:scale-95"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div> */}

          {/* Copyright */}
          {/* <div className="text-center text-sm font-medium text-gray-300">
            <p>© 2025 Demandsetu Tours. All rights reserved.</p>
            <p className="mt-1 text-xs max-w-2xl mx-auto leading-snug">
              The content and images used on this site are copyright protected and copyrights
              vest with the respective owners. Unauthorized use is prohibited and punishable by law.
            </p>
          </div>
        </div> */}
      {/* // </footer> */} 
    </>
  );
};

export default WhyDemandSetuSection;
