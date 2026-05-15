import React from "react";

const projects = [
  { title: "Portfolio Website", description: "My personal portfolio built with React & Tailwind" },
  { title: "E-commerce App", description: "Full-stack store using React & FastAPI" },
  { title: "Blog Platform", description: "React front-end with FastAPI backend" },
];

export default function Projects() {
  return (
    <section className="p-10 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-5">Projects</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <div key={i} className="p-5 border rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
