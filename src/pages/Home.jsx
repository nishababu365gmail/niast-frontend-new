import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-slate-50">

      {/* HERO */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-6xl mx-auto px-6 py-28">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold leading-tight max-w-3xl"
          >
            Industry-Ready Software Training
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-slate-300 text-lg max-w-2xl mt-6"
          >
            Professional training in .NET Full Stack, Python Full Stack,
            React and MERN — focused on real-world development and deployment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-10 flex gap-4"
          >
            <a
              href="/courses"
              className="bg-blue-600 px-6 py-3 rounded font-semibold hover:bg-blue-700 transition"
            >
              View Courses
            </a>

            <a
              href="/contact"
              className="border border-white/30 px-6 py-3 rounded font-semibold hover:bg-white hover:text-slate-900 transition"
            >
              Enquire Now
            </a>
          </motion.div>

        </div>
      </section>

      {/* WHY US */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">

          {[
            "Real-World Projects",
            "Industry-Focused Curriculum",
            "Modern Deployment Practices"
          ].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm"
            >
              <h3 className="font-semibold text-lg mb-2">{item}</h3>
              <p className="text-sm text-slate-600">
                Learn with a strong focus on practical skills used in real
                production systems.
              </p>
            </motion.div>
          ))}

        </div>
      </section>

    </div>
  );
}
