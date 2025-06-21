import WhyDemandSetuFooterBanner from './WhyDemandSetuFooterBanner';
import { Instagram, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

const WhyDemandSetuSection = () => {
  return (
    <>
      <section className="pt-12 pb-12 bg-orange-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-5xl font-bold mb-4 text-white text-center sm:text-left">
                Why Demandsetu tours ?
              </h3>
              <h5 className="mb-6 text-2xl font-bold text-white">
                We have experience to deal with metropolitan cities with 150+ ground team suppliers.
              </h5>
            </div>
            <div className="text-center">
              <div className="inline-block">
                <div className="w-32 h-32 bg-orange-200 rounded-full flex items-center justify-center m-4">
                  <div className="text-6xl">🧑‍💼</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <WhyDemandSetuFooterBanner />
      </section>

      <footer className="bg-orange-500 text-white pt-8 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 mb-6">
            <a
              href="#"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center no-underline transition-all duration-300 transform hover:scale-110 active:scale-95"
            >
              <Instagram className="w-5 h-5 text-black" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center no-underline transition-all duration-300 transform hover:scale-110 active:scale-95"
            >
              <Facebook className="w-5 h-5 text-black" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center no-underline transition-all duration-300 transform hover:scale-110 active:scale-95"
            >
              <Twitter className="w-5 h-5 text-black" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center no-underline transition-all duration-300 transform hover:scale-110 active:scale-95"
            >
              <Linkedin className="w-5 h-5 text-black" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center no-underline transition-all duration-300 transform hover:scale-110 active:scale-95"
            >
              <Youtube className="w-5 h-5 text-black" />
            </a>
          </div>
          <div className="text-center text-sm text-white font-bold">
            <p className="m-0">© 2024 Demandstu Tours. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default WhyDemandSetuSection;
