import { useState } from "react";
const skills = [
  // Frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "React", level: 90, category: "frontend" },
  { name: "Sass", level: 60, category: "frontend" },
  { name: "Tailwind CSS", level: 80, category: "frontend" },

  // Backend
  { name: "Jest.js", level: 50, category: "backend" },
  { name: "C#", level: 90, category: "backend" },
  { name: "C++", level: 95, category: "backend" },
  { name: "SQL", level: 85, category: "backend" },

  // Tools
  { name: "Git/GitHub", level: 90, category: "tools" },

  { name: "VS Code", level: 95, category: "tools" },
];

const categories = ["all", "frontend", "backend", "tools"];
export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className=" container mx-auto  max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12  text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <div className="filter flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((button, key) => {
            return (
              <button
                onClick={() => setActiveCategory(button)}
                className={`px-5 rounded-full transition-colors duration-300 capitalize py-2 ${activeCategory === button ? "bg-primary text-primary-foreground " : "bg-seconary/70 text-foreground hover:bg-secondary"}`}
                key={key}
              >
                {button}
              </button>
            );
          })}
        </div>
        <div className="skills  grid lg:grid-cols-3 md:grid-cols-2 gap-6">
          {skills.map((item, key) => {
            if (item.category === activeCategory || activeCategory === "all") {
              return (
                <div
                  className="bg-card rounded-lg shadow-xs p-6 card-hover"
                  key={key}
                >
                  <h3 className="text-left mb-3 font-bold text-lg">
                    {item.name}
                  </h3>
                  <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                      style={{ width: item.level + "%" }}
                    ></div>
                  </div>
                  <span className="text-right w-full block mt-1 text-muted-foreground">
                    {item.level}%
                  </span>
                </div>
              );
            }
          })}
        </div>
      </div>
    </section>
  );
}
