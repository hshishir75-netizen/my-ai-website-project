
import React, { useState, useEffect, useRef } from 'react';
import { RESOURCES, USEFUL_LINKS, GALLERY_IMAGES, DEV_INFO, YOUTUBE_VIDEO_ID, UNIVERSITY_LOGO_URL } from './constants';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  // Fix: Use number type for interval ID in browser environment instead of NodeJS.Timeout
  const autoSlideRef = useRef<number | null>(null);

  // Auto-play slider logic with reset capability
  const startAutoSlide = () => {
    stopAutoSlide();
    // Fix: Use window.setInterval to ensure browser-compatible return type (number)
    autoSlideRef.current = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 3000);
  };

  const stopAutoSlide = () => {
    if (autoSlideRef.current) window.clearInterval(autoSlideRef.current);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const nextImage = () => {
    setCurrentSlide((prev) => (prev + 1) % GALLERY_IMAGES.length);
    startAutoSlide(); // Reset timer on manual click
  };

  const prevImage = () => {
    setCurrentSlide((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
    startAutoSlide(); // Reset timer on manual click
  };

  // Scroll reveal logic
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (Math.abs(currentScrollY - lastScrollY.current) > 5) {
        if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
          if (!isMenuOpen) setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        lastScrollY.current = currentScrollY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMenuOpen]);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col pt-[66px]">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 glass-card px-6 py-2 shadow-sm border-b border-slate-200/50 transition-transform duration-300 ease-in-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img 
              src={UNIVERSITY_LOGO_URL} 
              alt="RU Logo" 
              className="h-[50px] w-auto object-contain bg-white p-1 rounded-md shadow-sm" 
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-blue-900 leading-tight">University of Rajshahi</span>
              <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Banking & Insurance</span>
            </div>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#home" className="hover:text-blue-700 transition-all hover:scale-105">Home</a>
            <a href="#materials" className="hover:text-blue-700 transition-all hover:scale-105">Resources</a>
            <a href="#links" className="hover:text-blue-700 transition-all hover:scale-105">Quick Links</a>
            <a href="#media" className="hover:text-blue-700 transition-all hover:scale-105">Campus Media</a>
            <a href="#contact" className="hover:text-blue-700 transition-all hover:scale-105">Contact</a>
          </div>
          <button 
            className="md:hidden text-slate-600 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-4 pb-4 animate-fadeIn px-2 border-t border-slate-100 pt-4 max-h-[80vh] overflow-y-auto">
            <a href="#home" className="block text-slate-600 font-medium hover:text-blue-700" onClick={handleLinkClick}>Home</a>
            <a href="#materials" className="block text-slate-600 font-medium hover:text-blue-700" onClick={handleLinkClick}>Resources</a>
            <a href="#links" className="block text-slate-600 font-medium hover:text-blue-700" onClick={handleLinkClick}>Quick Links</a>
            <a href="#media" className="block text-slate-600 font-medium hover:text-blue-700" onClick={handleLinkClick}>Campus Media</a>
            <a href="#contact" className="block text-slate-600 font-medium hover:text-blue-700" onClick={handleLinkClick}>Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-16 md:py-24 px-6 overflow-hidden scroll-mt-24">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-1/2 bg-blue-50 rounded-full blur-3xl opacity-60 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <img 
              src={UNIVERSITY_LOGO_URL} 
              alt="University of Rajshahi Logo" 
              className="w-32 h-32 md:w-40 md:h-40 mx-auto object-contain drop-shadow-xl"
            />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 mb-2 leading-tight">
            University of Rajshahi
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 mb-10">
            Department of Banking & Insurance
          </h2>
          
          <div className="bg-white/60 backdrop-blur-sm p-8 md:p-12 rounded-[2.5rem] border border-white shadow-xl inline-block max-w-4xl">
            <p className="text-lg md:text-2xl text-slate-700 leading-relaxed font-medium">
              Welcome to the Banking & Insurance Department’s Student Resource Hub.
              A website created by students, for students. Here you can easily access and download essential PDFs, notes, and documents to support your academic journey.
            </p>
          </div>
        </div>
      </section>

      {/* Study Materials Section */}
      <section id="materials" className="py-20 bg-slate-100 px-6 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Study Resources</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-4"></div>
            <div className="text-slate-700 max-w-2xl mx-auto leading-relaxed">
              <p className="text-lg font-semibold uppercase tracking-wide">Download PDFs, Notes, Course Outline</p>
              <p className="text-sm mt-1 opacity-80">(Click any server icon below) <span className="text-blue-700 font-bold">(No login Require)</span></p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {RESOURCES.map((res, idx) => (
              <a 
                key={idx} 
                href={res.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-10 rounded-3xl bg-white shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-2 flex flex-col items-center text-center"
              >
                <div className={`w-20 h-20 ${res.color} rounded-2xl flex items-center justify-center text-white text-3xl mb-6 shadow-inner transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                  <i className={`fas ${res.icon}`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{res.label}</h3>
              </a>
            ))}
          </div>
          <div className="mt-12 text-center">
            <div className="inline-block px-6 py-4 bg-white/50 border border-slate-200 rounded-2xl max-w-2xl text-slate-500 text-sm italic shadow-sm">
              <i className="fas fa-info-circle mr-2 text-blue-600"></i>
              Note: The course PDFs and materials provided here may vary depending on the respective course teacher. Please pardon any differences.
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Used URL Section */}
      <section id="links" className="py-20 px-6 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Frequently Used URL</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-4"></div>
            <p className="text-slate-600">Quick access to essential university portals and social platforms.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {USEFUL_LINKS.map((link, idx) => {
              const isImageUrl = link.icon.startsWith('http');
              return (
                <a 
                  key={idx} 
                  href={link.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-lg hover:border-blue-200 transition-all group"
                >
                  <div className={`w-12 h-12 ${link.bgColor} rounded-xl flex items-center justify-center text-white text-xl flex-shrink-0 mr-4 shadow-sm group-hover:rotate-12 transition-transform overflow-hidden`}>
                    {isImageUrl ? (
                      <img src={link.icon} alt={link.label} className="w-full h-full object-cover p-1.5" />
                    ) : (
                      <i className={link.icon}></i>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 leading-snug">{link.label}</h3>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Campus Media Section */}
      <section id="media" className="py-20 bg-slate-50 px-6 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Campus Media</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-4"></div>
            <p className="text-slate-600">Memories from our department's tours and events.</p>
          </div>
          
          <div className="flex flex-col gap-12 items-center">
            {/* Video Area */}
            <div className="w-full max-w-4xl">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
                  title="Campus Picnic Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="mt-6 p-6 glass-card rounded-2xl border-l-4 border-blue-700 bg-white shadow-sm">
                <h3 className="text-xl font-bold mb-2">University Picnic Tour</h3>
                <p className="text-slate-600 italic">"A journey through nature and friendship. Watch the highlights of our recent department trip."</p>
              </div>
            </div>

            {/* Gallery Area - Minimal Clean Look */}
            <div className="w-full max-w-4xl relative group">
              <div className="relative h-[300px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
                {GALLERY_IMAGES.map((img, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    {/* Background Blur for Free Size Support */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110"
                      style={{ backgroundImage: `url(${img.url})` }}
                    />
                    
                    {/* Main Image - Contain Mode */}
                    <img
                      src={img.url}
                      alt="Gallery Slide"
                      className="relative z-10 w-full h-full object-contain p-2 sm:p-4 transition-transform duration-700 group-hover:scale-[1.01]"
                    />
                  </div>
                ))}

                {/* Manual Control Buttons */}
                <button 
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100 z-30 shadow-lg"
                  aria-label="Previous Image"
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100 z-30 shadow-lg"
                  aria-label="Next Image"
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
                
                {/* Dots */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-30">
                  {GALLERY_IMAGES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setCurrentSlide(idx);
                        startAutoSlide();
                      }}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        idx === currentSlide ? 'bg-white w-8 shadow-sm' : 'bg-white/40 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="contact" className="py-20 bg-slate-950 text-white px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-64 h-64 flex-shrink-0 relative">
              <div className="absolute inset-0 border-4 border-blue-600 rounded-3xl rotate-6"></div>
              <img 
                src={DEV_INFO.photo} 
                alt={DEV_INFO.name}
                className="w-full h-full object-cover rounded-3xl relative z-10 shadow-2xl"
              />
            </div>
            <div className="flex-grow text-center md:text-left">
              <span className="inline-block px-4 py-1 bg-blue-700 text-white text-xs font-bold rounded-full mb-4 uppercase tracking-widest">ABOUT THIS WEBSITE</span>
              <h2 className="text-4xl font-bold mb-2">{DEV_INFO.name}</h2>
              
              {/* Batch Info Lines */}
              <div className="flex flex-col space-y-1 mb-6">
                <div className="flex items-center justify-center md:justify-start space-x-2 text-slate-300">
                  <i className="fas fa-graduation-cap text-blue-500 w-5"></i>
                  <span className="font-medium">{DEV_INFO.universityBatch}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-2 text-slate-300">
                  <i className="fas fa-landmark text-blue-500 w-5"></i>
                  <span className="font-medium">{DEV_INFO.departmentBatch}</span>
                </div>
              </div>

              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                {DEV_INFO.bio}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left mb-6">
                {/* Email Card */}
                <div className="flex items-center space-x-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 transition-colors hover:border-blue-600">
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-slate-500">Email Contact</p>
                    <p className="text-sm font-medium truncate" title={DEV_INFO.email}>{DEV_INFO.email}</p>
                  </div>
                </div>

                {/* Facebook Card */}
                <a 
                  href={DEV_INFO.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center space-x-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 transition-colors hover:border-blue-600 group"
                >
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <i className="fab fa-facebook text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Facebook</p>
                  </div>
                </a>

                {/* Telegram Card */}
                <a 
                  href={DEV_INFO.telegram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center space-x-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 transition-colors hover:border-blue-600 group"
                >
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400 group-hover:bg-blue-400 group-hover:text-white transition-all">
                    <i className="fab fa-telegram text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Telegram</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-950 text-slate-600 text-center text-sm border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <p>© {new Date().getFullYear()} Banking & Insurance Hub, University of Rajshahi. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
