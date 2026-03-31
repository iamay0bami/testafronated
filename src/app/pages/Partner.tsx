import { motion } from "motion/react";
import { useState } from "react";

export function Partner() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    type: "",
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
            WORK WITH US
          </span>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            PARTNER
          </h1>
        </motion.div>

        {/* Partnership Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <p className="text-xl text-white/80 leading-relaxed mb-16 max-w-3xl">
            Collaborate with Afronated to reach an engaged community of creative youth
            and culture enthusiasts.
          </p>

          {/* Partnership Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Brand Partnerships */}
            <div className="border border-white/10 p-8 hover:border-[#ef4444]/40 transition-colors">
              <div className="w-12 h-12 bg-[#ef4444]/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 border-2 border-[#ef4444] rounded"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Brand Partnerships</h3>
              <p className="text-white/70 leading-relaxed">
                Authentic integration opportunities that align with our community values
                and creative vision.
              </p>
            </div>

            {/* Event Coverage */}
            <div className="border border-white/10 p-8 hover:border-[#ef4444]/40 transition-colors">
              <div className="w-12 h-12 bg-[#ef4444]/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 border-2 border-[#ef4444] rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Event Coverage</h3>
              <p className="text-white/70 leading-relaxed">
                Professional documentation and storytelling for festivals, showcases, and
                cultural events.
              </p>
            </div>

            {/* Content Creation */}
            <div className="border border-white/10 p-8 hover:border-[#ef4444]/40 transition-colors">
              <div className="w-12 h-12 bg-[#ef4444]/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 border-2 border-[#ef4444]"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Content Creation</h3>
              <p className="text-white/70 leading-relaxed">
                Custom video production, interviews, and editorial content tailored to
                your objectives.
              </p>
            </div>

            {/* Community Access */}
            <div className="border border-white/10 p-8 hover:border-[#ef4444]/40 transition-colors">
              <div className="w-12 h-12 bg-[#ef4444]/20 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 border-2 border-[#ef4444] rounded-lg rotate-45"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3">Community Access</h3>
              <p className="text-white/70 leading-relaxed">
                Direct engagement with our audience through sponsored content and
                collaborative campaigns.
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center py-8">
            <p className="text-white/60 mb-2">For partnership inquiries and media kit</p>
            <a
              href="mailto:afronated@gmail.com"
              className="text-[#ef4444] hover:text-[#ef4444]/80 transition-colors font-medium text-xl"
            >
              afronated@gmail.com
            </a>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-[#ef4444]/30 mb-16"></div>

        {/* Inquiry Form Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="max-w-3xl mx-auto">
            <h2
              className="text-4xl md:text-5xl font-black tracking-tight mb-4"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              SEND AN INQUIRY
            </h2>
            <p className="text-white/60 mb-12">
              Tell us about your brand or project and we'll follow up with our media kit.
            </p>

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
                  placeholder="you@company.com"
                  className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-[#ef4444] outline-none transition-colors text-white placeholder:text-white/30"
                />
              </div>

              {/* Organization */}
              <div>
                <label
                  htmlFor="organization"
                  className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2"
                >
                  Organization
                </label>
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Brand / Company"
                  className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-[#ef4444] outline-none transition-colors text-white placeholder:text-white/30"
                />
              </div>

              {/* Type */}
              <div>
                <label
                  htmlFor="type"
                  className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2"
                >
                  Type *
                </label>
                <select
                  id="type"
                  name="type"
                  required
                  value={formData.type}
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
                  <option value="sponsorship">Sponsorship</option>
                  <option value="brand-partnership">Brand Partnership</option>
                  <option value="event-coverage">Event Coverage</option>
                  <option value="content-creation">Content Creation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium tracking-wider uppercase text-white/60 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your brand and how you'd like to work together..."
                  rows={6}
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
                Send Inquiry
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}