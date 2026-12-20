import React from 'react'

export default function Course() {

const Freecourse = () => { console.log("free course") }
const Paidcourse = () => { console.log("paid course") }

const courses = [
    {
      id: 1,
      title: "React.js Complete Masterclass",
      category: "Frontend",
      level: "Beginner",
      duration: "12 hours",
      type: "Free",
      price: 0,
      students: "2.4k",
      color: "from-cyan-500 to-blue-600",
      icon: "⚛️",
      description: "Learn React fundamentals, hooks, components and routing."
    },
    {
      id: 2,
      title: "Advanced React & TypeScript",
      category: "Frontend",
      level: "Advanced",
      duration: "20 hours",
      type: "Paid",
      price: 1499,
      students: "1.8k",
      color: "from-violet-500 to-purple-700",
      icon: "💻",
      description: "Master scalable React architecture and TypeScript."
    },
    {
      id: 3,
      title: "Node.js API Development",
      category: "Backend",
      level: "Intermediate",
      duration: "15 hours",
      type: "Free",
      price: 0,
      students: "3.1k",
      color: "from-green-500 to-emerald-700",
      icon: "🟢",
      description: "Build REST APIs using Node.js, Express and MongoDB."
    },
    {
      id: 4,
      title: "Generative AI & RAG",
      category: "AI & ML",
      level: "Intermediate",
      duration: "18 hours",
      type: "Paid",
      price: 2499,
      students: "980",
      color: "from-orange-500 to-pink-600",
      icon: "🤖",
      description: "Build AI applications with LLMs, embeddings and RAG."
    },
    {
      id: 5,
      title: "JavaScript Fundamentals",
      category: "Frontend",
      level: "Beginner",
      duration: "8 hours",
      type: "Free",
      price: 0,
      students: "5.2k",
      color: "from-yellow-500 to-orange-500",
      icon: "🟨",
      description: "Learn JavaScript from basics to modern ES6 concepts."
    },
    {
      id: 6,
      title: "Full Stack Development",
      category: "Full Stack",
      level: "Advanced",
      duration: "30 hours",
      type: "Paid",
      price: 3999,
      students: "1.2k",
      color: "from-indigo-500 to-blue-700",
      icon: "🚀",
      description: "Build production-ready applications using MERN stack."
    }
  ];

  return (
    <>

    <div class='flex gap-4 flex-col md:flex-row justify-center items-center'>
    {/* Course Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-3 gap-6 mt-6 mb-10">

          {courses.map((course) => (
            <article
              key={course.id}
              className="bg-white rounded-2xl overflow-hidden
              border border-slate-200 hover:shadow-xl
              hover:-translate-y-1 transition duration-300"
            >

              {/* Thumbnail */}
              <div className={`h-44 bg-gradient-to-br
                ${course.color} flex items-center
                justify-center relative`}
              >
                <span className="text-6xl">
                  {course.icon}
                </span>

                <span className={`absolute top-4 right-4
                  text-xs font-bold px-3 py-1.5 rounded-full
                  ${course.type === "Free"
                    ? "bg-white text-emerald-700"
                    : "bg-white text-indigo-700"}`}
                >
                  {course.type}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">

                <div className="flex justify-between
                  items-center gap-2 mb-3">
                  <span className="text-xs font-semibold
                    text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                    {course.category}
                  </span>

                  <span className="text-xs text-slate-500">
                    {course.level}
                  </span>
                </div>

                <h3 className="text-lg font-bold
                  text-slate-900 leading-snug">
                  {course.title}
                </h3>

                <p className="text-sm text-slate-500
                  mt-2 leading-relaxed min-h-10">
                  {course.description}
                </p>

                <div className="flex items-center gap-4
                  text-xs text-slate-500 mt-5">
                  <span>◷ {course.duration}</span>
                  <span>♙ {course.students} learners</span>
                </div>

                <div className="border-t border-slate-100
                  mt-5 pt-4 flex justify-between
                  items-center gap-3">

                  <div>
                    <p className="text-xs text-slate-400">
                      Course price
                    </p>
                    <p className="font-bold text-lg text-slate-900">
                      {course.type === "Free"
                        ? "Free"
                        : `₹${course.price.toLocaleString("en-IN")}`}
                    </p>
                  </div>

                  <button
                    onClick={() => alert(
                      `Selected: ${course.title}`
                    )}
                    className={`px-4 py-2.5 rounded-lg
                    text-sm font-semibold transition ${
                      course.type === "Free"
                        ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`}
                  >
                    {course.type === "Free"
                      ? "Start Learning"
                      : "Buy Course"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
    </div>
    
    </>
  )
}
