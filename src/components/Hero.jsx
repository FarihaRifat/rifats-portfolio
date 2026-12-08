import profilePic from '../assets/fariha.jpeg'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-20 items-center overflow-hidden bg-[#09090f] px-6 pt-24 text-white"
    >
      <div className="absolute left-1/2 top-1/2 -z-0 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 py-16 md:grid-cols-2">
        {/* Left side: text */}
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm
            <span className="text-violet-400"> Fariha Rifat.</span>
            <br />
            <span className="text-gray-400">Aspiring Developer</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            I'm a Computer Science and Engineering student passionate about
            programming, web development, and building useful digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-violet-500 px-6 py-3.5 font-semibold transition hover:bg-violet-400"
            >
              Explore Projects ↗️
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-6 py-3.5 font-semibold transition hover:border-violet-400 hover:text-violet-300"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex gap-5 text-lg">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-white"
            >
              GitHub ↗️
            </a>
            <a
              href="https://www.linkedin.com/in/fariha-jahan-rifat/"
              target="_blank"
              rel="noreferrer"
              className="text-red-400 hover:text-white"
            >
              LinkedIn ↗️
            </a>
          </div>
        </div>

        {/* Right side: picture */}
        <div className="flex justify-center">
          <div className="h-72 w-72 overflow-hidden rounded-full border-4 border-violet-400/40 shadow-2xl shadow-violet-500/20 sm:h-96 sm:w-96">
            <img
              src={profilePic}
              alt="Fariha Rifat"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero