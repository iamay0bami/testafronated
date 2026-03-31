import { motion } from "motion/react";

export function Terms() {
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
            TERMS OF SERVICE
          </h1>
          <p className="text-white/60 mb-12">Last updated: March 31, 2026</p>

          <div className="space-y-8 text-white/80 leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Acceptance of Terms</h2>
              <p>
                By accessing and using Afronated's website and services, you accept and agree
                to be bound by these Terms of Service. If you do not agree to these terms,
                please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Use of Services</h2>
              <p className="mb-4">
                Our services are provided for creative and community purposes. You agree to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Use our services lawfully and responsibly</li>
                <li>Not submit false or misleading information</li>
                <li>Respect intellectual property rights</li>
                <li>Not engage in harmful or abusive behavior</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Intellectual Property</h2>
              <p>
                All content on the Afronated website, including videos, images, text, and
                logos, is owned by Afronated or our content creators. Unauthorized use of our
                content is prohibited.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">User Submissions</h2>
              <p>
                When you submit content or information to us, you grant Afronated a
                non-exclusive license to use, reproduce, and display that content for the
                purposes of reviewing submissions and potential feature opportunities.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Limitation of Liability</h2>
              <p>
                Afronated is not liable for any indirect, incidental, or consequential damages
                arising from your use of our services. We provide services "as is" without
                warranties of any kind.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Continued use of our
                services after changes indicates acceptance of the updated terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-white">Contact</h2>
              <p>
                For questions about these terms, please contact us at{" "}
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
