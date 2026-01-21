import Sidebar from "@/components/Sidebar";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "what", label: "What I Do" },
  { id: "resume", label: "Resume" },
  { id: "portfolio", label: "Portfolio" },
  { id: "testimonial", label: "Testimonial" },
  { id: "contact", label: "Contact" },
];

export default function Page() {
  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      
      {/* Sidebar */}
      <Sidebar sections={sections} />

      {/* Main content */}
      <main className="ml-64 w-full">
        
        <Section id="home" title="Welcome">
          <h1 className="text-5xl font-bold mb-4">I&apos;m Simone</h1>
          <p className="text-gray-300">Based in Los Angeles, California.</p>
          <button className="mt-6 px-6 py-3 rounded-full border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black transition">
            Hire Me
          </button>
        </Section>

        <Section id="about" title="About Me" />
        <Section id="what" title="What I Do" />
        <Section id="resume" title="Resume" />
        <Section id="portfolio" title="Portfolio" />
        <Section id="testimonial" title="Testimonial" />
        <Section id="contact" title="Contact" />

      </main>
    </div>
  );
}

/* Reusable Section Component */
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="min-h-screen px-16 py-24 border-b border-white/10 flex flex-col justify-center"
    >
      <h2 className="text-3xl font-semibold mb-6">{title}</h2>
      {children ?? <p className="text-gray-400">Section content here...</p>}
    </section>
  );
}