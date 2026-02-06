import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="bg-slate-50">

      {/* Header */}
      <section className="bg-white py-20 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-6"
          >
            About Us
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-slate-600 leading-relaxed"
          >
            We are a professional software training institute focused on
            building real-world development skills that match today’s
            industry standards.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold mb-4">
              Our Approach
            </h2>

            <p className="text-slate-700 mb-4 leading-relaxed">
              Our programs are designed with a strong focus on practical
              implementation. We emphasize clean architecture, modern tools,
              and deployment practices used in real production environments.
            </p>

            <p className="text-slate-700 leading-relaxed">
              Instead of limiting learning to theory, we guide students
              through real-world projects that build confidence and
              problem-solving ability.
            </p>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold mb-4">
              What We Teach
            </h2>

            <ul className="space-y-4 text-slate-700">
              <li className="flex gap-3">
                <span className="text-blue-600 font-semibold">•</span>
                Full Stack development using .NET, Python, React and MERN
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-semibold">•</span>
                API-driven application design and clean coding practices
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-semibold">•</span>
                Database design with SQL and MySQL
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600 font-semibold">•</span>
                Modern deployment using Docker and cloud platforms
              </li>
            </ul>
          </motion.div>

        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-12"
          >
            Our Values
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Practical Learning",
                desc: "Hands-on training focused on real development scenarios."
              },
              {
                title: "Industry Standards",
                desc: "Modern tools, workflows and best practices."
              },
              {
                title: "Long-Term Skills",
                desc: "Building strong fundamentals that last beyond tools."
              }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-8 rounded-xl shadow-sm"
              >
                <h3 className="font-semibold text-lg mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
