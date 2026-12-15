import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Send, X } from 'lucide-react';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectItem, ProjectsSection } from './sections/ProjectsSection';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const closeContact = () => {
    setContactOpen(false);
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <div
      className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <main>
        <HeroSection onContactClick={() => setContactOpen(true)} />
        <MarqueeSection />
        <AboutSection onContactClick={() => setContactOpen(true)} />
        <ServicesSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
      </main>

      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeContact}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[36px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
            >
              <button
                type="button"
                onClick={closeContact}
                aria-label="Close contact dialog"
                className="absolute right-5 top-5 rounded-full p-2 text-[#D7E2EA]/70 hover:bg-[#D7E2EA]/10 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="hero-heading font-black uppercase text-3xl sm:text-4xl tracking-tight mb-2">
                Let&apos;s Talk
              </h3>
              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/75 mb-6">
                Tell Mina about your 3D, motion, branding, or web project.
              </p>

              {submitted ? (
                <div className="py-10 flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D7E2EA]/15 border border-[#D7E2EA]/40 flex items-center justify-center">
                    <Check className="w-6 h-6 text-[#D7E2EA]" />
                  </div>
                  <p className="text-lg font-medium uppercase tracking-wider">
                    Message Received
                  </p>
                  <p className="text-sm font-light text-[#D7E2EA]/70 max-w-xs">
                    Thanks for reaching out. Mina will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={closeContact}
                    className="mt-2 rounded-full border-2 border-[#D7E2EA] px-8 py-2.5 text-xs font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-widest text-[#D7E2EA]/70 mb-1.5"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Share your vision, timeline, or deliverables..."
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3.5 text-xs sm:text-sm transition-transform duration-200 hover:scale-[1.02]"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow:
                        '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      outline: '2px solid #FFFFFF',
                      outlineOffset: '-3px',
                    }}
                  >
                    <Send className="w-4 h-4" />
                    Send Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-5 top-5 rounded-full p-2 text-[#D7E2EA]/80 hover:bg-[#D7E2EA]/10 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-baseline gap-4 mb-6 pr-10">
                <span className="font-black text-4xl sm:text-5xl text-[#D7E2EA]">
                  {selectedProject.number}
                </span>
                <div>
                  <span className="block text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-medium uppercase text-[#D7E2EA]">
                    {selectedProject.name}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img
                  src={selectedProject.col2Image}
                  alt={`${selectedProject.name} featured render`}
                  className="w-full h-64 sm:h-80 md:col-span-2 object-cover rounded-[28px]"
                />
                <img
                  src={selectedProject.col1Images[0]}
                  alt={`${selectedProject.name} detail 1`}
                  className="w-full h-56 object-cover rounded-[28px]"
                />
                <img
                  src={selectedProject.col1Images[1]}
                  alt={`${selectedProject.name} detail 2`}
                  className="w-full h-56 object-cover rounded-[28px]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
