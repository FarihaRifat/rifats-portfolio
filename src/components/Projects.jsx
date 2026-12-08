import { ExternalLink, FolderGit2 } from 'lucide-react'

const projects = [
  {
    title: 'Portfolio Website',
    description:
      'A responsive personal portfolio website showcasing my skills, education, and projects.',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/',
    demo: '#',
    number: '01',
  },
  {
    title: 'BMI Calculator',
    description:
      'A simple BMI calculator that calculates Body Mass Index from height and weight.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/',
    demo: '#',
    number: '02',
  },
  {
    title: 'Task Manager',
    description:
      'A task manager to organize daily activities and keep track of completed tasks.',
    technologies: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/',
    demo: '#',
    number: '03',
  },
]

function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-y border-white/5 bg-[#0d0d16] py-24 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-400">
            My Work
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            Featured <span className="text-violet-400">Projects</span>
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-gray-400">
            Here are some projects I've worked on while learning and practicing
            development.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-violet-400/40"
            >
              <div className="mb-7 flex items-center justify-between">
                <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300">
                  <FolderGit2 size={27} />
                </div>
                <span className="text-3xl font-black text-white/10">
                  {project.number}
                </span>
              </div>

              <h3 className="text-xl font-bold transition group-hover:text-violet-300">
                {project.title}
              </h3>

              <p className="mt-3 flex-1 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex gap-5 border-t border-white/10 pt-5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-violet-300"
                >
                  GitHub ↗️
                </a>

                <a
                  href={project.demo}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-violet-300"
                >
                  Live Demo <ExternalLink size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects