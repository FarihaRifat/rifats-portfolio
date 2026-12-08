import profilePic from '../assets/rifat.jpeg'
import { UserRound, GraduationCap, Code2 } from 'lucide-react'

function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-white/5 bg-[#0d0d16] py-24 text-white"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        {/* Profile picture */}
<div className="flex justify-center">
  <div className="h-64 w-64 overflow-hidden rounded-3xl border border-violet-400/30 sm:h-80 sm:w-80">
    <img
      src={profilePic}
      alt="Rifat's profile"
      className="h-full w-full object-cover"
    />
  </div>
</div>

        {/* About text */}
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-400">
            About Me
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            A little about <span className="text-violet-400">myself</span>
          </h2>

          <p className="mt-6 leading-8 text-gray-400">
            I'm a Computer Science and Engineering student who enjoys learning
            new technologies and solving problems through code.
          </p>

          <p className="mt-4 leading-8 text-gray-400">
            I'm currently exploring web development and improving my programming
            skills by building practical projects.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 p-4">
              <GraduationCap className="text-violet-400" size={26} />
              <div>
                <p className="font-semibold">Education</p>
                <p className="text-sm text-gray-400">CSE Student</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 p-4">
              <Code2 className="text-violet-400" size={26} />
              <div>
                <p className="font-semibold">Interests</p>
                <p className="text-sm text-red-400">Web Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About