export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Industry-Ready Software Training
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            Professional training in .NET Full Stack, Python Full Stack,
            React and MERN with real-world projects and expert mentorship.
          </p>

          <div className="flex gap-4">
            <a
              href="/courses"
              className="bg-blue-600 px-6 py-3 rounded font-semibold hover:bg-blue-700"
            >
              View Courses
            </a>
            <a
              href="/contact"
              className="border border-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-black"
            >
              Enquire Now
            </a>
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Courses
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ".NET Full Stack",
              "Python Full Stack",
              "React",
              "MERN Stack"
            ].map(course => (
              <div
                key={course}
                className="bg-white p-6 rounded shadow hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-xl mb-3">
                  {course}
                </h3>
                <p className="text-gray-600">
                  Practical training focused on real-world development.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
