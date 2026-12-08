function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090f] py-7 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-center sm:flex-row">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Fariha Rifat. All rights reserved.
        </p>

        <a
          href="#home"
          className="text-sm text-gray-400 transition hover:text-violet-300"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

export default Footer