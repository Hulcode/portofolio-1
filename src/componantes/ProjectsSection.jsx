import {
  ArrowBigRight,
  ArrowRight,
  ExternalLinkIcon,
  Github,
} from "lucide-react";
import sudokuImg from "../assets/Screenshot 2026-03-10 162834.png";
import prayImg from "../assets/Screenshot 2026-03-10 164138.png";
import weatherImg from "../assets/1772483995753.jfif";
const projects = [
  {
    id: 1,
    title: "Sudoku Game",
    description:
      "A fully interactive Sudoku puzzle built with JavaScript that allows users to solve puzzles directly in the browser. The project focuses on implementing game logic, validating user input, and creating a clean and responsive interface for an engaging puzzle-solving experience.",
    image: sudokuImg,
    tags: ["JS", "TailwindCSS", "Html/CSS", "Sass"],
    demoUrl: "https://hulcode.github.io/sudoku/",
    githubUrl: "https://github.com/Hulcode/sudoku",
  },
  {
    id: 2,
    title: "Pray Time Game",
    description:
      "A web application that displays daily Islamic prayer times based on the selected city. The project fetches real-time data from an external API and presents it in a clean, user-friendly interface.",
    image: prayImg,
    tags: ["React", "API Integration", "JavaScript", "CSS"],
    demoUrl: "https://hulcode-prayes-time.netlify.app/",
    githubUrl: "https://github.com/Hulcode/prayTime",
  },
  {
    id: 3,
    title: "Weather",
    description:
      "A responsive web application that displays real-time weather information for different cities. The app fetches live weather data from an external API and presents temperature, conditions, and other details through a clean and user-friendly interface.",
    image: weatherImg,
    tags: ["React", "JavaScript", "Weather API", "CSS"],
    demoUrl: "https://imaginative-kulfi-e9e769.netlify.app/",
    githubUrl: "https://github.com/Hulcode/weather",
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-24 px-4 relative " id="projects">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          {" "}
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((pro) => {
            return (
              <div
                key={pro.id}
                className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover "
              >
                <div className="h-48 overflow-hidden ">
                  <img
                    src={pro.image}
                    alt={pro.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-wrap gap-2 mb-4 p-6">
                  {pro.tags.map((tag) => {
                    return (
                      <span className="px-2 py-1 border-2 font-medium rounded-full bg-secondary text-secondary">
                        {tag}
                      </span>
                    );
                  })}
                </div>
                <h3 className="text-xl font-semibold mb-1 px-5">{pro.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 px-5">
                  {pro.description}
                </p>
                <div className="flex justify-between items-center p-5">
                  <div className="flex space-x-3 ">
                    <a
                      href={pro.demoUrl}
                      target="_blank"
                      className="text-foreground/80  hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLinkIcon size={20} />
                    </a>
                    <a
                      href={pro.githubUrl}
                      target="_blank"
                      className="text-foreground/80  hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className=" text-center my-12">
          <a
            target="_blank"
            href="https://github.com/Hulcode"
            className="gap-2 cosmic-button w-fit flex items-center mx-auto"
          >
            Check My Github
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
