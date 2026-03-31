import { motion } from "motion/react";

export function Privacy() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-4 md:px-8 bg-black text-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            className="text-5xl md:text-7xl font-black tracking-tighter mb-8"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            PRIVACY POLICY
          </h1>
          <p className="text-white/60 mb-12">Last updated: March 31, 2026</p>

          <div className="space-y-8 text-white/80 leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Introduction</h2>
              <p>
                At Afronated, we respect your privacy and are committed to protecting your
                personal data. This privacy policy explains how we collect, use, and protect
                your information.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Information We Collect</h2>
              <p className="mb-4">We collect information that you provide to us including:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Name and contact information (email, phone)</li>
                <li>Information provided in forms and inquiries</li>
                <li>Social media handles when provided</li>
                <li>Usage data and analytics</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">How We Use Your Data</h2>
              <p className="mb-4">We use your information to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Respond to your inquiries and submissions</li>
                <li>Process partnership requests</li>
                <li>Improve our services and content</li>
                <li>Send updates about our work (with your consent)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Data Protection</h2>
              <p>
                We implement appropriate security measures to protect your personal
                information. Your data is stored securely and we do not sell or share your
                information with third parties without your consent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Your Rights</h2>
              <p className="mb-4">You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal data</li>
                <li>Request correction or deletion of your data</li>
                <li>Withdraw consent at any time</li>
                <li>File a complaint with a supervisory authority</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Contact Us</h2>
              <p>
                If you have any questions about this privacy policy, please contact us at{" "}
                <a
                  href="mailto:afronated@gmail.com"
                  className="text-[#ef4444] hover:text-[#ef4444]/80 transition-colors"
                >
                  afronated@gmail.com
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
