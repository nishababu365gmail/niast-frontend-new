import { Code, Database, Server, Layers } from "lucide-react";

const courses = [
  {
    title: ".NET Full Stack",
    icon: <Layers className="w-10 h-10 text-blue-600" />,
    description:
      "ASP.NET Core, Web API, SQL/MySQL, React, authentication, deployment and real-world projects."
  },
  {
    title: "Python Full Stack",
    icon: <Server className="w-10 h-10 text-green-600" />,
    description:
      "Python, Django/FastAPI, REST APIs, MySQL, frontend basics and production deployment."
  },
  {
    title: "React",
    icon: <Code className="w-10 h-10 text-sky-600" />,
    description:
      "Modern React with hooks, routing, state management, API integration and best practices."
  },
  {
    title: "MERN Stack",
    icon: <Database className="w-10 h-10 text-emerald-600" />,
    description:
      "MongoDB, Express, React and Node.js with complete end-to-end application development."
  }
];

export default function Courses() {
  return (
    <div className="bg-slate-50">

      {/* Header */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Courses
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Industry-focused programs designed to make you job-ready with
            real-world skills and modern tools.
          </p>
        </div>
      </section>

      {/* Course Cards */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map(course => (
            <div
              key={course.title}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-4">
                {course.icon}
              </div>

              <h2 className="text-xl font-semibold mb-3">
                {course.title}
              </h2>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {course.description}
              </p>

              <a
                href="/contact"
                className="inline-block text-sm font-semibold text-blue-600 hover:underline"
              >
                Enquire →
              </a>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
