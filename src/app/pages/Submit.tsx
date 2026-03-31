import { motion } from "motion/react";
import { useState } from "react";

export function Submit() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    intention: "",
    socialHandle: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission logic here
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 md:px-8 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="w-12 h-1 bg-[#ef4444] mb-6"></div>
          <span className="inline-block px-4 py-2 bg-[#ef4444]/20 border border-[#ef4444]/40 rounded-full text-[#ef4444] text-xs font-bold tracking-widest uppercase mb-4">
            GET INVOLVED
          </span>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            PUT ME ON
          </h1>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Message/Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-white/80 leading-relaxed">
              Are you an artist or musician? Know someone we should feature? Want to
              collaborate? We'd love to hear from you.
            </p>

            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] mt-2 flex-shrink-0"></span>
                <span>Submit your music or creative projects</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] mt-2 flex-shrink-0"></span>
                <span>Request an interview or feature</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] mt-2 flex-shrink-0"></span>
                <span>Collaboration ideas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] mt-2 flex-shrink-0"></span>
                <span>Just want to be part of the community</span>
              </li>
            </ul>

            <div className="pt-6">
              <p className="text-white/60 mb-2">Or email us directly at</p>
              <a
                href="mailto:afronated@gmail.com"
                className="text-[#ef4444] hover:text-[#ef4444]/80 transition-colors font-medium text-lg"
              >
                afronated@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-[#ef4444] outline-none transition-colors text-white placeholder:text-white/30"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-[#ef4444] outline-none transition-colors text-white placeholder:text-white/30"
                />
              </div>

              {/* I want to... */}
              <div>
                <label
                  htmlFor="intention"
                  className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2"
                >
                  I want to... *
                </label>
                <select
                  id="intention"
                  name="intention"
                  required
                  value={formData.intention}
                  onChange={handleChange}
                  className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-[#ef4444] outline-none transition-colors text-white appearance-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.6)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 0 center",
                    backgroundSize: "24px",
                    paddingRight: "32px",
                  }}
                >
                  <option value="">Select...</option>
                  <option value="submit-story">Submit my story</option>
                  <option value="recommend">Recommend someone to feature</option>
                  <option value="collaborate">Collaborate with Afronated</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              {/* Social Handle */}
              <div>
                <label
                  htmlFor="socialHandle"
                  className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2"
                >
                  Social Handle
                </label>
                <input
                  type="text"
                  id="socialHandle"
                  name="socialHandle"
                  value={formData.socialHandle}
                  onChange={handleChange}
                  placeholder="@yourhandle"
                  className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-[#ef4444] outline-none transition-colors text-white placeholder:text-white/30"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2"
                >
                  Tell us more *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your ideas, links to your work, what you'd like to collaborate on..."
                  rows={5}
                  className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-[#ef4444] outline-none transition-colors text-white placeholder:text-white/30 resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full md:w-auto px-12 py-4 bg-white text-black hover:bg-[#ef4444] hover:text-white transition-all duration-300 font-bold tracking-wide uppercase"
              >
                Submit
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}