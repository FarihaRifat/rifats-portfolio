import {
  Code2,
  Braces,
  Globe,
  Palette,
  Database,
  GitBranch,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Building user interfaces for the web.',
    icon: Globe,
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Styling & Design',
    description: 'Creating clean and responsive layouts.',
    icon: Palette,
    skills: ['Tailwind CSS', 'Responsive Design'],
  },
  {
    title: 'Programming',
    description: 'Learning programming fundamentals.',
    icon: Braces,
    skills: ['Java', 'C', 'Problem Solving'],
  },
  {
    title: 'Developer Tools',
    description: 'Tools used to build and manage projects.',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'VS Code'],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 bg-[#09090f] py-24 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-400">
            What I Know
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            My <span className="text-violet-400">Skills</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
            Technologies and tools I'm learning and using in my projects.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-violet-400/40"
              >
                <div className="mb-5 inline-flex rounded-xl bg-violet-500/15 p-3 text-violet-300">
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold">{group.title}</h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills