const courses = [
  {
    title: ".NET Full Stack",
    description:
      "ASP.NET Core, Web API, SQL/MySQL, React, authentication, deployment and real projects."
  },
  {
    title: "Python Full Stack",
    description:
      "Python, Django/FastAPI, REST APIs, MySQL, frontend basics and production deployment."
  },
  {
    title: "React",
    description:
      "Modern React with hooks, routing, state management, API integration and best practices."
  },
  {
    title: "MERN Stack",
    description:
      "MongoDB, Express, React, Node.js with complete end-to-end application development."
  }
];

export default function Courses() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-center mb-12">
          Our Courses
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map(course => (
            <div
              key={course.title}
              className="bg-white p-6 rounded shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold mb-3">
                {course.title}
              </h2>
              <p className="text-gray-600 text-sm">
                {course.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
