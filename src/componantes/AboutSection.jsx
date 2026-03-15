import { Briefcase, Code, User } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className=" container max-w-5xl ">
      <h1 className="text-3xl font-bold mb-6">
        About<span className="text-primary"> Me</span>
      </h1>
      <div className="content grid grid-cols-1 md:grid-cols-2 gap-12 ">
        <div className="space-y-6">
          <h3 className="font-semibold text-2xl">bla fweladd sada</h3>

          <p className="text-muted-foreground">
            I’m a frontend developer (currently) focused on building modern,
            responsive, and user-friendly web applications using React and
            JavaScript. I enjoy turning ideas into clean, interactive interfaces
            that provide a smooth user experience.
          </p>
          <p className="text-muted-foreground">
            I’m a frontend developer (currently) focused on building modern,
            responsive, and user-friendly web applications using React and
            JavaScript. I enjoy turning ideas into clean, interactive interfaces
            that provide a smooth user experience.
          </p>
          <div className="flex flex-col md:flex-row gap-4 pt-4 justify-center">
            <a href="#contact" className="cosmic-button">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="gradient-border p-6 card-hover flex flex-row gap-3">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Code className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-bold text-lg">Web Development</h4>
              <p className="text-muted-foreground">
                blblblb l lbllbb lblbllbblb b lblbl
              </p>
            </div>
          </div>
          <div className="gradient-border p-6 card-hover flex flex-row gap-3">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <User className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-bold text-lg">UI/UX Design</h4>
              <p className="text-muted-foreground">
                blblblb l lbllbb lblbllbblb b lblbl
              </p>
            </div>
          </div>
          <div className="gradient-border p-6 card-hover flex flex-row gap-3">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-left">
              <h4 className="font-bold text-lg">Project Manegment</h4>
              <p className="text-muted-foreground">
                blblblb l lbllbb lblbllbblb b lblbl
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
